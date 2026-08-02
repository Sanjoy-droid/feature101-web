"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";

/**
 * Use this in any server action that requires authentication.
 * Throws if the user is not authenticated.
 *
 * @example
 * import { requireSession } from "@/features/auth";
 *
 * export async function createPost(data: PostData) {
 *   const session = await requireSession();
 *   // if we reach here, user is guaranteed logged in
 *   console.log(session.user.id); // safe to use
 * }
 */
export async function requireSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    throw new Error("Unauthorized");
  }
  return session;
}

/**
 * Returns the session if authenticated, null otherwise.
 * Use this when the action is accessible to both authed and unauthed users.
 */
export async function getOptionalSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}
