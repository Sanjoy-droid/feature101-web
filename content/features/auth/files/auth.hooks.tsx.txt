"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { SignInSchema, SignUpSchema } from "./auth.schemas";
import { signInAction, signUpAction } from "./auth.actions";
import type {
  SignInCredentials,
  SignUpCredentials,
  SignInFieldErrors,
  SignUpFieldErrors,
} from "./auth.types";

export function useAuth() {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [signInFieldErrors, setSignInFieldErrors] = useState<SignInFieldErrors>(
    {},
  );
  const [signUpFieldErrors, setSignUpFieldErrors] = useState<SignUpFieldErrors>(
    {},
  );

  // Reactive session state from Better Auth — re-renders on change
  // refetch() manually re-syncs the client store after server-side sign in/up
  const {
    data: session,
    isPending: isSessionPending,
    refetch,
  } = authClient.useSession();

  const signIn = async (credentials: SignInCredentials) => {
    setError(null);
    setSignInFieldErrors({});

    // Layer 1 — client-side Zod, instant, no network call
    const clientResult = SignInSchema.safeParse(credentials);
    if (!clientResult.success) {
      const fieldErrors: SignInFieldErrors = {};
      for (const issue of clientResult.error.issues) {
        const field = issue.path[0] as keyof SignInFieldErrors;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      }
      setSignInFieldErrors(fieldErrors);
      return;
    }

    setIsLoading(true);

    // Layer 2 — server action: Zod again + auth.api.signInEmail via nextCookies
    const response = await signInAction(credentials);

    if (response.fieldErrors && Object.keys(response.fieldErrors).length > 0) {
      setSignInFieldErrors(response.fieldErrors as SignInFieldErrors);
      setIsLoading(false);
      return;
    }

    if (response.error) {
      setError(response.error);
      setIsLoading(false);
      return;
    }

    // auth.api.signInEmail sets the cookie server-side but does not update
    // the authClient store — refetch() syncs it so useSession() reflects
    // the new session immediately without a full page reload
    await refetch();
    router.refresh();
    router.push("/dashboard");
  };

  const signUp = async (
    credentials: SignUpCredentials & { confirmPassword: string },
  ) => {
    setError(null);
    setSignUpFieldErrors({});

    // Layer 1 — client-side Zod, instant, no network call
    const clientResult = SignUpSchema.safeParse(credentials);
    if (!clientResult.success) {
      const fieldErrors: SignUpFieldErrors = {};
      for (const issue of clientResult.error.issues) {
        const field = issue.path[0] as keyof SignUpFieldErrors;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      }
      setSignUpFieldErrors(fieldErrors);
      return;
    }

    setIsLoading(true);

    // Layer 2 — server action: Zod again + auth.api.signUpEmail via nextCookies
    const response = await signUpAction(credentials);

    if (response.fieldErrors && Object.keys(response.fieldErrors).length > 0) {
      setSignUpFieldErrors(response.fieldErrors as SignUpFieldErrors);
      setIsLoading(false);
      return;
    }

    if (response.error) {
      setError(response.error);
      setIsLoading(false);
      return;
    }

    // Same as signIn — refetch syncs the client store after server-side sign up
    await refetch();
    router.refresh();
    router.push("/dashboard");
  };

  // signOut stays on authClient — it handles both cookie clearing and
  // client store update in one call, no refetch needed
  const signOut = async () => {
    setIsLoading(true);
    setError(null);
    await authClient.signOut();
    router.refresh();
    router.push("/login");
  };

  const clearErrors = () => {
    setError(null);
    setSignInFieldErrors({});
    setSignUpFieldErrors({});
  };

  return {
    // Actions
    signIn,
    signUp,
    signOut,
    clearErrors,
    // State
    session,
    user: session?.user ?? null,
    isAuthenticated: !!session,
    isLoading,
    isSessionPending,
    // Errors
    error, // general / server-level error
    signInFieldErrors, // per-field errors for sign in form
    signUpFieldErrors, // per-field errors for sign up form
  };
}
