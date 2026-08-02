"use client";
// CLIENT PATTERN — useAuth()
//
// Use useAuth() in any "use client" component that needs:
// - current user / session data       → user, session, isAuthenticated
// - sign in / sign up / sign out      → signIn(), signUp(), signOut()
// - loading + error state             → isLoading, error, fieldErrors
//
// NOTE: Never call requireSession() or getOptionalSession() from a client component — those are server-only. useAuth() is the client equivalent.

import { LogoutButton, useAuth } from "@/features/auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function DashboardClient() {
  const { user, isAuthenticated, isSessionPending } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isSessionPending && !isAuthenticated) router.push("/login");
  }, [isSessionPending, isAuthenticated, router]);

  if (isSessionPending) return null;
  if (!isAuthenticated) return null;
  if (!user) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Client pattern — useAuth()</CardTitle>
        <CardDescription className="text-sm">
          This card is a{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-xs">
            &quot;use client&quot;
          </code>{" "}
          component. Session comes from{" "}
          <code className="bg-muted px-1 py-0.5 rounded text-xs">
            useAuth()
          </code>{" "}
          — reactive, re-renders automatically when session changes. No server
          round-trip.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 text-base">
          <p className="text-muted-foreground text-sm">Live output ↓</p>
          <p>
            <span className="text-muted-foreground">Name: </span>
            {user.name}
          </p>
          <p>
            <span className="text-muted-foreground">Email: </span>
            {user.email}
          </p>
        </div>

        <LogoutButton />

        <div className="flex flex-col gap-3 border-t pt-4 mt-1">
          <p className="text-muted-foreground text-sm">useAuth() exposes ↓</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-muted/40 rounded-lg p-3 flex flex-col gap-2">
              <p className="text-sm font-semibold">Actions</p>
              <div className="flex flex-col gap-1">
                {["signIn()", "signUp()", "signOut()", "clearErrors()"].map(
                  (fn) => (
                    <code
                      key={fn}
                      className="text-sm bg-muted px-1.5 py-0.5 rounded w-fit"
                    >
                      {fn}
                    </code>
                  ),
                )}
              </div>
            </div>
            <div className="bg-muted/40 rounded-lg p-3 flex flex-col gap-2">
              <p className="text-sm font-semibold">State</p>
              <div className="flex flex-col gap-1">
                {[
                  "user",
                  "session",
                  "isAuthenticated",
                  "isLoading",
                  "isSessionPending",
                  "error",
                  "signInFieldErrors",
                  "signUpFieldErrors",
                ].map((s) => (
                  <code
                    key={s}
                    className="text-sm bg-muted px-1.5 py-0.5 rounded w-fit"
                  >
                    {s}
                  </code>
                ))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
