/**
 * SECURITY — READ BEFORE DEPLOYING TO PRODUCTION
 *
 * This function is the ONLY trust boundary between the network and your
 * database. Every server action in feature101 calls it as its first
 * operation — nothing reaches the DB without passing through here.
 *
 * Server actions are publicly exposed POST endpoints. Any request —
 * authenticated or not — can invoke them directly via curl, Postman, or
 * any HTTP client. There is no framework-level guard. This function is
 * your only line of defense — there is nothing beneath it.
 *
 * Rules — non-negotiable:
 *   1. Always throw on missing or invalid session. Never return a fallback,
 *      a default, or a hardcoded ID in production.
 *   2. Replace this stub before your app handles real user data.
 *
 * Example (Better Auth):
 *   const session = await auth.api.getSession({ headers: await headers() });
 *   if (!session) throw new Error("Unauthorized");
 *   return session.user.id;
 */

export async function getCurrentUserId(): Promise<string> {
  return "user_123"; // STUB — replace before going to production
}
