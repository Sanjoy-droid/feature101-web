// feature101-web/app/api/webhooks/dodo/route.ts

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { nanoid } from "nanoid";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(req: NextRequest) {
  let rawBody: string;

  try {
    rawBody = await req.text();
  } catch {
    return NextResponse.json({ error: "Could not read body" }, { status: 400 });
  }

  // Verify Dodo webhook signature
  const signature = req.headers.get("webhook-signature") ?? "";
  const secret = process.env.DODO_WEBHOOK_SECRET!;

  const isValid = await verifyDodoSignature(rawBody, signature, secret);
  if (!isValid) {
    console.error("Dodo webhook: invalid signature");
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event: Record<string, unknown>;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Only handle successful payments
  if (event.type !== "payment.succeeded") {
    return NextResponse.json({ received: true });
  }

  const data = event.data as Record<string, unknown>;
  const customer = data.customer as Record<string, string> | undefined;
  const email = customer?.email;
  const paymentId = data.payment_id as string | undefined;

  if (!email) {
    console.error("Dodo webhook: no email in payload");
    return NextResponse.json({ error: "No email" }, { status: 400 });
  }

  // Idempotency — don't double-issue for same payment
  if (paymentId) {
    const existing = await prisma.licenseKey.findFirst({
      where: { paymentId },
    });
    if (existing) {
      return NextResponse.json({ received: true });
    }
  }

  // Generate key
  const key = `feat101_${nanoid(24)}`;

  // Save to DB
  await prisma.licenseKey.create({
    data: {
      key,
      email,
      plan: "pro",
      paymentId: paymentId ?? null,
      seats: 1,
      valid: true,
    },
  });

  // Send email
  try {
    await resend.emails.send({
      from: "feature101 <keys@feature101.xyz>",
      to: email,
      subject: "Your feature101 Pro license key 🎉",
      html: buildEmail(key),
    });
  } catch (emailErr) {
    // Don't fail the webhook if email fails — key is already saved
    console.error("Resend error:", emailErr);
  }

  return NextResponse.json({ received: true });
}

async function verifyDodoSignature(
  body: string,
  signature: string,
  secret: string,
): Promise<boolean> {
  try {
    if (!signature || !secret) return false;
    const encoder = new TextEncoder();
    const keyData = encoder.encode(secret);
    const bodyData = encoder.encode(body);

    const cryptoKey = await crypto.subtle.importKey(
      "raw",
      keyData,
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"],
    );

    const sigBytes = Buffer.from(signature, "hex");
    return await crypto.subtle.verify("HMAC", cryptoKey, sigBytes, bodyData);
  } catch (err) {
    console.error("Signature verification error:", err);
    return false;
  }
}

function buildEmail(key: string): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="background:#0a0a0a;color:#fff;font-family:monospace;margin:0;padding:0;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center" style="padding:48px 16px;">
        <table width="480" cellpadding="0" cellspacing="0" style="background:#111;border:1px solid #222;border-radius:12px;padding:40px;">
          <tr>
            <td>
              <p style="font-size:24px;font-weight:bold;margin:0 0 8px;">You're a feature101 Pro ✦</p>
              <p style="color:#888;margin:0 0 24px;font-size:14px;">Ship features, not boilerplate.</p>

              <p style="color:#888;font-size:13px;margin:0 0 8px;">1. Add this to your project's <code style="background:#1a1a1a;padding:2px 6px;border-radius:4px;">.env</code>:</p>
              <div style="background:#000;border:1px solid #333;border-radius:8px;padding:16px;margin-bottom:24px;">
                <code style="color:#4ade80;font-size:14px;">FEATURE101_KEY=${key}</code>
              </div>

              <p style="color:#888;font-size:13px;margin:0 0 8px;">2. Install any pro feature:</p>
              <div style="background:#000;border:1px solid #333;border-radius:8px;padding:16px;margin-bottom:24px;">
                <code style="color:#60a5fa;font-size:14px;">npx feature101@latest add checkout</code>
              </div>

              <p style="color:#555;font-size:12px;margin:0;">
                Keep this key safe. Lost it? Reply to this email or contact
                <a href="mailto:support@feature101.xyz" style="color:#888;">support@feature101.xyz</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}
