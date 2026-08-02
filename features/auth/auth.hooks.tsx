"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { MagicLinkSchema } from "./auth.schemas";
import type { MagicLinkCredentials, MagicLinkFieldErrors } from "./auth.types";

export function useAuth() {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<MagicLinkFieldErrors>({});
  const [linkSent, setLinkSent] = useState(false);

  const { data: session, isPending: isSessionPending } =
    authClient.useSession();

  const user = session?.user ?? null;
  const isAuthenticated = !!session;

  const sendMagicLink = async ({ email }: MagicLinkCredentials) => {
    setError(null);
    setFieldErrors({});

    // Client-side Zod — instant, no network call
    const result = MagicLinkSchema.safeParse({ email });
    if (!result.success) {
      setFieldErrors({ email: result.error.issues[0]?.message });
      return;
    }

    setIsLoading(true);

    const { error: sendError } = await authClient.signIn.magicLink({
      email: result.data.email,
      callbackURL: "/dashboard",
    });

    setIsLoading(false);

    if (sendError) {
      setError(sendError.message ?? "Something went wrong");
      return;
    }

    setLinkSent(true);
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
    setFieldErrors({});
  };

  return {
    // Actions
    sendMagicLink,
    signOut,
    clearErrors,
    // State
    session,
    user,
    isAuthenticated,
    isLoading,
    isSessionPending,
    linkSent,
    // Errors
    error, // general / server-level error
    fieldErrors, // per-field errors for the magic link form
  };
}
