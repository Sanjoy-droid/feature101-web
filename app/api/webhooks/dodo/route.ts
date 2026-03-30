// feature101-web/app/api/webhooks/dodo/route.ts

import { NextRequest, NextResponse } from "next/server";
import { Webhook } from "standardwebhooks";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { nanoid } from "nanoid";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const headersList = await headers();

  const webhookHeaders = {
    "webhook-id": headersList.get("webhook-id") ?? "",
    "webhook-signature": headersList.get("webhook-signature") ?? "",
    "webhook-timestamp": headersList.get("webhook-timestamp") ?? "",
  };

  // Verify signature
  try {
    const wh = new Webhook(process.env.DODO_WEBHOOK_SECRET!);
    wh.verify(rawBody, webhookHeaders);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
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
    console.error("Webhook: no email in payload");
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
    console.error("Resend error:", emailErr);
  }

  return NextResponse.json({ received: true });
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
              <p style="color:#888;font-size:13px;margin:0 0 8px;">1. Add this to your project's .env:</p>
              <div style="background:#000;border:1px solid #333;border-radius:8px;padding:16px;margin-bottom:24px;">
                <code style="color:#4ade80;font-size:14px;">FEATURE101_KEY=${key}</code>
              </div>
              <p style="color:#888;font-size:13px;margin:0 0 8px;">2. Install any pro feature:</p>
              <div style="background:#000;border:1px solid #333;border-radius:8px;padding:16px;margin-bottom:24px;">
                <code style="color:#60a5fa;font-size:14px;">npx feature101@latest add bookmark</code>
              </div>
              <p style="color:#555;font-size:12px;margin:0;">
                Lost your key? Email <a href="mailto:support@feature101.xyz" style="color:#888;">support@feature101.xyz</a>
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
