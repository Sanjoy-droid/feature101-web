// app/api/webhooks/dodo/route.ts
import { Webhooks } from "@dodopayments/nextjs";
import { prisma } from "@/lib/prisma";
import { nanoid } from "nanoid";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export const POST = Webhooks({
  webhookKey: process.env.DODO_WEBHOOK_SECRET!,

  // ─── Lifetime purchase ───────────────────────────────
  onPaymentSucceeded: async (payload) => {
    const data = payload.data as Record<string, unknown>;
    const subscriptionId = data.subscription_id as string | undefined;
    if (subscriptionId) return;

    const customer = data.customer as Record<string, string> | undefined;
    const email = customer?.email;
    const paymentId = data.payment_id as string | undefined;

    if (!email) return;

    if (paymentId) {
      const existing = await prisma.licenseKey.findFirst({
        where: { paymentId },
      });
      if (existing) return;
    }

    const key = `feat101_${nanoid(24)}`;
    await prisma.licenseKey.create({
      data: {
        key,
        email,
        plan: "pro_lifetime",
        paymentId: paymentId ?? null,
        expiresAt: null,
        valid: true,
      },
    });

    // ✅ create Better Auth user for lifetime buyers
    await prisma.user.upsert({
      where: { email },
      create: {
        id: crypto.randomUUID(),
        name: email.split("@")[0],
        email,
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      update: { updatedAt: new Date() },
    });

    await sendKeyEmail(email, key, "lifetime");
  },

  // ─── Yearly subscription started ────────────────────
  onSubscriptionActive: async (payload) => {
    const data = payload.data as Record<string, unknown>;
    const customer = data.customer as Record<string, string> | undefined;
    const email = customer?.email;
    const subscriptionId = data.subscription_id as string | undefined;

    if (!email || !subscriptionId) return;

    // Idempotency
    const existing = await prisma.licenseKey.findFirst({
      where: { subscriptionId },
    });
    if (existing) return;

    const key = `feat101_${nanoid(24)}`;
    const expiresAt = new Date();
    expiresAt.setFullYear(expiresAt.getFullYear() + 1);

    await prisma.licenseKey.create({
      data: {
        key,
        email,
        plan: "pro_yearly",
        subscriptionId,
        expiresAt,
        valid: true,
      },
    });

    // ✅ NEW — create Better Auth user so they can sign in via magic link
    await prisma.user.upsert({
      where: { email },
      create: {
        id: crypto.randomUUID(),
        name: email.split("@")[0],
        email,
        emailVerified: true, // they paid = email is real
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      update: {
        updatedAt: new Date(), // already exists, just touch it
      },
    });

    await sendKeyEmail(email, key, "yearly");
  },

  // ─── Yearly renewed ─────────────────────────────────
  onSubscriptionRenewed: async (payload) => {
    const data = payload.data as Record<string, unknown>;
    const subscriptionId = data.subscription_id as string | undefined;
    if (!subscriptionId) return;

    const license = await prisma.licenseKey.findFirst({
      where: { subscriptionId },
    });
    if (!license) return;

    const base =
      license.expiresAt && license.expiresAt > new Date()
        ? license.expiresAt
        : new Date();
    const newExpiry = new Date(base);
    newExpiry.setFullYear(newExpiry.getFullYear() + 1);

    await prisma.licenseKey.update({
      where: { id: license.id },
      data: { expiresAt: newExpiry, valid: true },
    });

    // ✅ NEW — ensure user still exists (handles edge cases)
    await prisma.user.upsert({
      where: { email: license.email },
      create: {
        id: crypto.randomUUID(),
        name: license.email.split("@")[0],
        email: license.email,
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      update: { updatedAt: new Date() },
    });
  },

  // ─── Yearly cancelled / failed / expired ────────────
  onSubscriptionCancelled: async (payload) => {
    await invalidateSubscription(payload);
  },
  onSubscriptionFailed: async (payload) => {
    await invalidateSubscription(payload);
  },
  onSubscriptionExpired: async (payload) => {
    await invalidateSubscription(payload);
  },
});

// ─── Helpers ──────────────────────────────────────────

async function invalidateSubscription(payload: unknown) {
  const data = (payload as Record<string, unknown>).data as Record<
    string,
    unknown
  >;
  const subscriptionId = data.subscription_id as string | undefined;
  if (!subscriptionId) return;

  await prisma.licenseKey.updateMany({
    where: { subscriptionId },
    data: { valid: false },
  });

  // ✅ NEW — delete their Better Auth sessions so they're logged out immediately
  const license = await prisma.licenseKey.findFirst({
    where: { subscriptionId },
  });
  if (license) {
    const user = await prisma.user.findUnique({
      where: { email: license.email },
    });
    if (user) {
      await prisma.session.deleteMany({ where: { userId: user.id } });
    }
  }
}

async function sendKeyEmail(
  email: string,
  key: string,
  plan: "lifetime" | "yearly",
) {
  try {
    await resend.emails.send({
      from: "feature101 <keys@feature101.dev>",
      to: email,
      subject: "Your feature101 Pro license key 🎉",
      html: buildEmail(key, plan),
    });
  } catch (err) {
    console.error("Resend error:", err);
  }
}

function buildEmail(key: string, plan: "lifetime" | "yearly"): string {
  const planNote =
    plan === "yearly"
      ? `<p style="color:#888;font-size:12px;margin:0 0 16px;">Your key is valid for 1 year and renews automatically.</p>`
      : `<p style="color:#888;font-size:12px;margin:0 0 16px;">Lifetime access — never expires.</p>`;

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
              <p style="color:#888;margin:0 0 8px;font-size:14px;">Full-stack features. Copy. Paste. Ship.</p>
              ${planNote}
              <p style="color:#888;font-size:13px;margin:0 0 8px;">1. Add this to your project's .env:</p>
              <div style="background:#000;border:1px solid #333;border-radius:8px;padding:16px;margin-bottom:24px;">
                <code style="color:#4ade80;font-size:14px;">FEATURE101_KEY=${key}</code>
              </div>
              <p style="color:#888;font-size:13px;margin:0 0 8px;">2. Install any pro feature:</p>
              <div style="background:#000;border:1px solid #333;border-radius:8px;padding:16px;margin-bottom:24px;">
                <code style="color:#60a5fa;font-size:14px;">npx feature101@latest add bookmark</code>
              </div>
              <p style="color:#555;font-size:12px;margin:0;">
                Questions? Email <a href="mailto:support@feature101.dev" style="color:#888;">support@feature101.dev</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
