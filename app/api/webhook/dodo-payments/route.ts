import { Webhooks } from "@dodopayments/nextjs";
import { prisma } from "@/lib/prisma";
import { generateLicenseKey } from "@/lib/license-key";

// Handles both one-time (Lifetime) and subscription (Yearly) purchases.
// Field names below (payment_id, customer_id, metadata) follow Dodo's
// existing naming elsewhere in their payloads. Confirm against a real
// test webhook delivery in the Dodo dashboard before going live.

export const POST = Webhooks({
  webhookKey: process.env.DODO_PAYMENTS_WEBHOOK_KEY!,

  onPaymentSucceeded: async (payload) => {
    const data = payload.data as unknown as {
      payment_id: string;
      subscription_id?: string;
      customer?: { customer_id: string };
      metadata?: Record<string, string>;
    };
    const userId = data.metadata?.userId;
    const plan = data.metadata?.plan;
    const email = data.metadata?.email;
    if (!userId || !plan || !email) {
      throw new Error("Webhook received with missing metadata");
    }

    const isYearly = plan === "PRO_YEARLY";
    const externalId = isYearly ? data.subscription_id : data.payment_id;
    const expiresAt = isYearly
      ? new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
      : null;

    await prisma.license.upsert({
      where: { userId },
      create: {
        userId,
        email,
        plan: plan as "PRO_LIFETIME" | "PRO_YEARLY",
        status: "ACTIVE",
        key: generateLicenseKey(),
        dodoExternalId: externalId,
        dodoCustomerId: data.customer?.customer_id,
        expiresAt,
      },
      update: {
        status: "ACTIVE",
        dodoExternalId: externalId,
        dodoCustomerId: data.customer?.customer_id,
        ...(isYearly && { expiresAt }),
      },
    });
  },

  onRefundSucceeded: async (payload) => {
    const data = payload.data as unknown as { payment_id: string };
    await prisma.license.update({
      where: { dodoExternalId: data.payment_id },
      data: { status: "REFUNDED" },
    });
  },

  onSubscriptionActive: async (payload) => {
    const data = payload.data as unknown as {
      subscription_id: string;
      customer?: { customer_id: string };
      metadata?: Record<string, string>;
    };
    const userId = data.metadata?.userId;
    const email = data.metadata?.email;
    if (!userId || !email) {
      throw new Error("Webhook received with missing metadata");
    }
    await prisma.license.upsert({
      where: { userId },
      create: {
        userId,
        email,
        plan: "PRO_YEARLY",
        status: "ACTIVE",
        key: generateLicenseKey(),
        dodoExternalId: data.subscription_id,
        dodoCustomerId: data.customer?.customer_id,
        expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      },
      update: {
        status: "ACTIVE",
        dodoCustomerId: data.customer?.customer_id,
        expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      },
    });
  },

  onSubscriptionRenewed: async (payload) => {
    const data = payload.data as unknown as { subscription_id: string };
    await prisma.license.update({
      where: { dodoExternalId: data.subscription_id },
      data: {
        status: "ACTIVE",
        expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      },
    });
  },

  onSubscriptionCancelled: async (payload) => {
    const data = payload.data as unknown as { subscription_id: string };
    await prisma.license.update({
      where: { dodoExternalId: data.subscription_id },
      data: { status: "CANCELLED" },
    });
  },

  onSubscriptionExpired: async (payload) => {
    const data = payload.data as unknown as { subscription_id: string };
    await prisma.license.update({
      where: { dodoExternalId: data.subscription_id },
      data: { status: "EXPIRED" },
    });
  },
});
