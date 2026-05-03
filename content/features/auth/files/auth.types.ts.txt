import type { auth } from "@/lib/auth";
import type { authClient } from "@/lib/auth-client";

export type Session = typeof authClient.$Infer.Session;
export type User = Session["user"];

// Infer full server-side session type from Better Auth instance
export type ServerSession = Awaited<ReturnType<typeof auth.api.getSession>>;

export interface SignInCredentials {
  email: string;
  password: string;
}

export interface SignUpCredentials {
  name: string;
  email: string;
  password: string;
}

// Per-field validation errors — keys match the form field names
export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export interface SignInFieldErrors extends FieldErrors<SignInCredentials> {
  email?: string;
  password?: string;
}

export interface SignUpFieldErrors extends FieldErrors<
  SignUpCredentials & { confirmPassword: string }
> {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export interface AuthState {
  isLoading: boolean;
  error: string | null; // general / server-level error
  signInFieldErrors: SignInFieldErrors; // per-field errors for sign in form
  signUpFieldErrors: SignUpFieldErrors; // per-field errors for sign up form
}
