"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { MagicLinkSchema } from "./auth.schemas";
import { validateMagicLinkEmail } from "./auth.actions";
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

    // Layer 1 — client-side Zod, instant, no network call
    const clientResult = MagicLinkSchema.safeParse({ email });
    if (!clientResult.success) {
      setFieldErrors({ email: clientResult.error.issues[0]?.message });
      return;
    }

    setIsLoading(true);

    // Layer 2 — server action re-validates, catches bypassed/malformed JS input
    const serverCheck = await validateMagicLinkEmail(clientResult.data.email);
    if (serverCheck.error) {
      setFieldErrors({ email: serverCheck.error });
      setIsLoading(false);
      return;
    }

    // Layer 2b — Better Auth's own handler
    const { error: sendError } = await authClient.signIn.magicLink({
      email: clientResult.data.email,
      callbackURL: "/dashboard",
    });

    setIsLoading(false);

    if (sendError) {
      setError(sendError.message ?? "Something went wrong");
      return;
    }

    setLinkSent(true);
  };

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
    sendMagicLink,
    signOut,
    clearErrors,
    session,
    user,
    isAuthenticated,
    isLoading,
    isSessionPending,
    linkSent,
    error,
    fieldErrors,
  };
}
