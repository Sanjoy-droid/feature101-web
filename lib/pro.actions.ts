"use server";

import { z } from "zod";
import { getSessionUserId } from "@/lib/get-session-user";
import { dodo } from "@/lib/dodo";
import { prisma } from "@/lib/prisma";
import { generateLicenseKey } from "@/lib/license-key";
import {
  PRO_LIFETIME_PRODUCT_ID,
  PRO_YEARLY_PRODUCT_ID,
} from "@/lib/pro.config";
import { LicenseStatus } from "@/generated/prisma/enums";

const returnUrlSchema = z.url();

/**
 * Creates a one-time checkout session for the site-wide Pro license.
 * metadata.userId is resolved server-side via the real session — never
 * accepted from the client. It's the webhook's only way to map a Dodo
 * payment back to a user.
 */

export async function createProCheckoutAction(
  plan: "PRO_LIFETIME" | "PRO_YEARLY",
): Promise<
  { checkoutUrl: string } | { error: "UNAUTHORIZED" | "ALREADY_ACTIVE" }
> {
  let userId: string;
  try {
    userId = await getSessionUserId();
  } catch {
    return { error: "UNAUTHORIZED" };
  }

  const user = await prisma.user.findUniqueOrThrow({
    where: { id: userId },
    select: { email: true },
  });

  const existing = await prisma.license.findUnique({
    where: { userId },
    select: { status: true },
  });
  if (existing?.status === "ACTIVE") {
    return { error: "ALREADY_ACTIVE" };
  }

  const returnUrl = returnUrlSchema.parse(process.env.DODO_PAYMENTS_RETURN_URL);
  const productId =
    plan === "PRO_LIFETIME" ? PRO_LIFETIME_PRODUCT_ID : PRO_YEARLY_PRODUCT_ID;

  const session = await dodo.checkoutSessions.create({
    product_cart: [{ product_id: productId, quantity: 1 }],
    metadata: { userId, plan, email: user.email },
    return_url: returnUrl,
  });

  const url = session.checkout_url;
  if (!url) throw new Error("Dodo did not return a checkout URL.");
  return { checkoutUrl: url };
}

/**
 * Returns whether the current user holds an active Pro license.
 * Catches Unauthorized so anonymous visitors on /pricing get
 * { isPro: false } instead of an error.
 */
export async function getProStatusAction(): Promise<{
  plan: "PRO_LIFETIME" | "PRO_YEARLY" | null;
}> {
  let userId: string;
  try {
    userId = await getSessionUserId();
  } catch {
    return { plan: null };
  }
  const license = await prisma.license.findUnique({
    where: { userId },
    select: { status: true, plan: true },
  });
  return { plan: license?.status === "ACTIVE" ? license.plan : null };
}

/**
 * Returns the current user's license key for display on /account.
 * Session-gated — throws Unauthorized for anonymous users (unlike
 * getProStatusAction, this page requires a real session to reach at all).
 */
export async function getLicenseAction(): Promise<{
  key: string | null;
  status: LicenseStatus | null;
}> {
  const userId = await getSessionUserId();

  const license = await prisma.license.findUnique({
    where: { userId },
    select: { key: true, status: true },
  });

  if (!license) return { key: null, status: null };
  return { key: license.key, status: license.status };
}

/**
 * Rotates the current user's license key. Old key stops working
 * immediately — any CLI using it will get 403 on next call.
 */
export async function regenerateLicenseKeyAction(): Promise<{ key: string }> {
  const userId = await getSessionUserId();

  const license = await prisma.license.findUnique({
    where: { userId },
    select: { status: true },
  });
  if (!license || license.status !== "ACTIVE") {
    throw new Error("No active Pro license to regenerate a key for.");
  }

  const key = generateLicenseKey();
  await prisma.license.update({ where: { userId }, data: { key } });
  return { key };
}
