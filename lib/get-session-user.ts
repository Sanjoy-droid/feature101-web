import { headers } from "next/headers";
import { auth } from "@/lib/auth";

/**
 * Trust boundary for feature101-web's own routes and actions — distinct
 * from the primitive's lib/get-current-user.ts stub. This resolves the
 * real Better Auth session server-side.
 *
 * Always throws on missing/invalid session. Never returns a fallback.
 */
export async function getSessionUserId(): Promise<string> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Unauthorized");
  return session.user.id;
}
