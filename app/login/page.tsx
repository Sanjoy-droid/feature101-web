"use client";

import { useState, type FormEvent } from "react";
import { Binary, ArrowRight, Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { AuthArchitectureFlow } from "@/components/auth-architecture-flow";

type Status = "idle" | "loading" | "sent" | "error";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");

    const { error } = await authClient.signIn.magicLink({
      email,
      callbackURL: "/dashboard",
    });

    setStatus(error ? "error" : "sent");
  }

  return (
    <div className="flex min-h-screen">
      <div className="flex w-full flex-col justify-center px-8 md:w-[40%] md:px-16">
        <div className="mx-auto w-full max-w-sm">
          <Link
            href="/"
            className="mb-10 flex items-center gap-2 text-lg font-semibold"
          >
            <Binary className="h-5 w-5 text-brand" />
            feature101
          </Link>

          <h1 className="text-2xl font-semibold tracking-tight">
            Sign in to feature101
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Enter your email — we&apos;ll send you a login link.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === "loading" || status === "sent"}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
              />
            </div>

            {status !== "sent" && (
              <button
                type="submit"
                disabled={status === "loading"}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send magic link
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            )}

            {status === "error" && (
              <p className="text-sm text-destructive">
                Something went wrong. Try again.
              </p>
            )}
          </form>

          {status === "sent" && (
            <div className="mt-4 space-y-2">
              <p className="text-sm text-emerald-400">
                ✓ Check your email — link sent to {email}
              </p>
              <button
                onClick={() => {
                  setStatus("idle");
                  setEmail("");
                }}
                className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                Use a different email
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="hidden bg-primary md:flex md:w-[60%] md:items-center md:justify-center">
        <AuthArchitectureFlow />
      </div>
    </div>
  );
}
