import { Webhooks } from "@dodopayments/nextjs";
import { prisma } from "@/lib/prisma";
import { generateLicenseKey } from "@/lib/license-key";
// One-time purchase only — no subscription lifecycle events needed.
// Field names below (payment_id, customer_id, metadata) follow Dodo's
// existing naming elsewhere in their payloads. Confirm against a real
// test webhook delivery in the Dodo dashboard before going live.

export const POST = Webhooks({
  webhookKey: process.env.DODO_PAYMENTS_WEBHOOK_KEY!,

  onPaymentSucceeded: async (payload) => {
    const data = payload.data as unknown as {
      payment_id: string;
      customer?: { customer_id: string };
      metadata?: Record<string, string>;
    };

    const userId = data.metadata?.userId;
    if (!userId) throw new Error("Webhook received with no userId in metadata");

    // await prisma.license.upsert({
    //   where: { userId },
    //   create: {
    //     userId,
    //     status: "ACTIVE",
    //     key: generateLicenseKey(),
    //     dodoPaymentId: data.payment_id,
    //     dodoCustomerId: data.customer?.customer_id,
    //   },
    //   update: {
    //     status: "ACTIVE",
    //     dodoPaymentId: data.payment_id,
    //     dodoCustomerId: data.customer?.customer_id,
    //     // key intentionally omitted — never rotate on retry
    //   },
    // });
  },

  onRefundSucceeded: async (payload) => {
    const data = payload.data as unknown as { payment_id: string };

    await prisma.license.update({
      where: { dodoPaymentId: data.payment_id },
      data: { status: "REFUNDED" },
    });
  },
});
