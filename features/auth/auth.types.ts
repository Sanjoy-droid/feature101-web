import type { auth } from "@/lib/auth";
import type { authClient } from "@/lib/auth-client";

export type Session = typeof authClient.$Infer.Session;
export type User = Session["user"];

// Infer full server-side session type from Better Auth instance
export type ServerSession = Awaited<ReturnType<typeof auth.api.getSession>>;

export interface MagicLinkCredentials {
  email: string;
}

// Per-field validation errors — keys match the form field names
export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export interface MagicLinkFieldErrors extends FieldErrors<MagicLinkCredentials> {
  email?: string;
}
