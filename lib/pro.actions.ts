"use server";

import { z } from "zod";
import { getSessionUserId } from "@/lib/get-session-user";
import { dodo } from "@/lib/dodo";
import { prisma } from "@/lib/prisma";
import { generateLicenseKey } from "@/lib/license-key";
import { PRO_PRODUCT_ID } from "@/lib/pro.config";

const returnUrlSchema = z.string().url();

/**
 * Creates a one-time checkout session for the site-wide Pro license.
 * metadata.userId is resolved server-side via the real session — never
 * accepted from the client. It's the webhook's only way to map a Dodo
 * payment back to a user.
 */

export async function createProCheckoutAction(): Promise<{
  checkoutUrl: string;
}> {
  const userId = await getSessionUserId();

  // const existing = await prisma.license.findUnique({
  //   where: { userId },
  //   select: { status: true },
  // });
  // if (existing?.status === "ACTIVE") {
  //   throw new Error("You already have an active Pro license.");
  // }

  const returnUrl = returnUrlSchema.parse(process.env.DODO_PAYMENTS_RETURN_URL);

  const session = await dodo.checkoutSessions.create({
    product_cart: [{ product_id: PRO_PRODUCT_ID, quantity: 1 }],
    metadata: { userId },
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
export async function getProStatusAction(): Promise<{ isPro: boolean }> {
  let userId: string;
  try {
    userId = await getSessionUserId();
  } catch {
    return { isPro: false };
  }

  // const license = await prisma.license.findUnique({
  //   where: { userId },
  //   select: { status: true },
  // });

  //return { isPro: license?.status === "ACTIVE" };
  return { isPro: true }; // temporarily
}

/**
 * Returns the current user's license key for display on /account.
 * Session-gated — throws Unauthorized for anonymous users (unlike
 * getProStatusAction, this page requires a real session to reach at all).
 */
// export async function getLicenseAction(): Promise<{
//   key: string | null;
//   status: "ACTIVE" | "REFUNDED" | null;
// }> {
//   const userId = await getSessionUserId();

// const license = await prisma.license.findUnique({
//   where: { userId },
//   select: { key: true, status: true },
// });

// if (!license) return { key: null, status: null };
// return { key: license.key, status: license.status };
// }

/**
 * Rotates the current user's license key. Old key stops working
 * immediately — any CLI using it will get 403 on next call.
 */
// export async function regenerateLicenseKeyAction(): Promise<{ key: string }> {
//   const userId = await getSessionUserId();
//
//   const license = await prisma.license.findUnique({
//     where: { userId },
//     select: { status: true },
//   });
//   if (!license || license.status !== "ACTIVE") {
//     throw new Error("No active Pro license to regenerate a key for.");
//   }
//
//   const key = generateLicenseKey();
//   await prisma.license.update({ where: { userId }, data: { key } });
//   return { key };
// }
