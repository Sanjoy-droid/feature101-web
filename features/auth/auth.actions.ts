"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { MagicLinkSchema } from "./auth.schemas";

export async function requireSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    throw new Error("Unauthorized");
  }
  return session;
}

export async function getOptionalSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}

/**
 * Server-side validation layer for magic link email.
 * Runs before hitting Better Auth's own route handler — gives us our
 * own error messages and constraints (e.g. max length) even if client
 * JS is bypassed.
 */
export async function validateMagicLinkEmail(email: string) {
  const result = MagicLinkSchema.safeParse({ email });
  if (!result.success) {
    return { error: result.error.issues[0]?.message ?? "Invalid email" };
  }
  return { error: null };
}
