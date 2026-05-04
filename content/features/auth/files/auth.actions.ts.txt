"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { SignInSchema, SignUpSchema } from "./auth.schemas";
import type { SignInCredentials, SignUpCredentials } from "./auth.types";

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

/**
 * Server-side sign in.
 * Zod validates first — if it passes, delegates to Better Auth.
 * Called from useAuth() hook after client-side Zod already passed.
 * Cookie is set automatically via nextCookies() plugin in lib/auth.ts.
 */
export async function signInAction(credentials: SignInCredentials) {
  // Server-side Zod — second layer, can't be bypassed even if JS is disabled
  const result = SignInSchema.safeParse(credentials);
  if (!result.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const field = String(issue.path[0]);
      if (!fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return { error: null, fieldErrors };
  }

  try {
    await auth.api.signInEmail({
      body: {
        email: result.data.email,
        password: result.data.password,
      },
    });
    return { error: null, fieldErrors: {} };
  } catch (e) {
    const message = e instanceof Error ? e.message : "Something went wrong";
    return { error: message, fieldErrors: {} };
  }
}

/**
 * Server-side sign up.
 * Zod validates first — confirmPassword is stripped before passing to Better Auth.
 * Cookie is set automatically via nextCookies() plugin in lib/auth.ts.
 */
export async function signUpAction(
  credentials: SignUpCredentials & { confirmPassword: string },
) {
  // Server-side Zod — second layer, can't be bypassed even if JS is disabled
  const result = SignUpSchema.safeParse(credentials);
  if (!result.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const field = String(issue.path[0]);
      if (!fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return { error: null, fieldErrors };
  }

  try {
    // Strip confirmPassword — Better Auth does not accept it
    const { confirmPassword: _, ...signUpData } = result.data;
    await auth.api.signUpEmail({
      body: signUpData,
    });
    return { error: null, fieldErrors: {} };
  } catch (e) {
    const message = e instanceof Error ? e.message : "Something went wrong";
    return { error: message, fieldErrors: {} };
  }
}
