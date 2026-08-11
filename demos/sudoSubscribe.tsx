"use client";
// ─── Hardcoded demo (mirrors SubscribeForm.tsx's UI exactly, zero real backend) ───
// No server action, no DB — local state + a fake setTimeout standing in for
// useSubscribe. subscriberCount is static and does NOT increment on success,
// matching real behavior (count only reflects on refresh/refetch).

import { useState } from "react";
import { Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import * as z from "zod";

type SubscribeFormStatus = "idle" | "loading" | "success" | "error";

const FAKE_SUBSCRIBE_MS = 700;
const DEMO_SUBSCRIBER_COUNT = 1284;

const subscribeSchema = z.object({
  email: z.email("Enter a valid email").trim().toLowerCase(),
});

function SudoSubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<SubscribeFormStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [alreadySubscribed, setAlreadySubscribed] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email || status === "loading") return;

    const parsed = subscribeSchema.safeParse({ email });
    if (!parsed.success) {
      setStatus("error");
      setError(parsed.error.issues[0]?.message ?? "Invalid email");
      return;
    }

    setStatus("loading");
    setError(null);

    setTimeout(() => {
      // Simple canned branch so the demo can show both success copy paths
      const isAlready = parsed.data.email === "demo@feature101.dev";
      setAlreadySubscribed(isAlready);
      setStatus("success");
    }, FAKE_SUBSCRIBE_MS);
  }

  const successMessage = alreadySubscribed
    ? "You're already subscribed."
    : "You're in — check your inbox.";

  return (
    <div className="text-center">
      <h2 className="mx-auto max-w-md text-2xl font-semibold tracking-tight text-foreground">
        Subscribe to our newsletter
      </h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
        Get updates delivered straight to your inbox.
      </p>

      {status === "success" ? (
        <p className="mt-7 flex items-center justify-center gap-2 text-sm font-medium text-foreground">
          <Check className="h-4 w-4 text-primary" />
          {successMessage}
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-6 flex max-w-sm items-center gap-2 rounded-lg border border-border bg-muted p-1.5"
        >
          <Input
            type="text"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            disabled={status === "loading"}
            className="h-9 flex-1 min-w-0 border-0 bg-transparent shadow-none focus-visible:ring-0"
          />
          <Button
            type="submit"
            disabled={status === "loading" || email.trim().length === 0}
            className="h-9 shrink-0 gap-1.5"
          >
            {status === "loading" ? "Sending…" : "Subscribe"}
          </Button>
        </form>
      )}

      {status === "error" && (
        <p className="mt-2 text-xs text-destructive">{error}</p>
      )}

      {status !== "success" && (
        <p className="mt-4 text-xs text-muted-foreground opacity-100">
          {DEMO_SUBSCRIBER_COUNT.toLocaleString()} people have already joined
        </p>
      )}
    </div>
  );
}

// ─── Root ───────────────────────────────────────────────────────────────────

export default function SudoSubscribe() {
  return (
    <main className="flex min-h-full w-full items-center justify-center bg-background px-4 py-20">
      <div className="w-full max-w-lg space-y-10">
        <div className="mx-auto max-w-md space-y-2 text-center">
          <span className="text-sm font-medium tracking-widest text-muted-foreground">
            feature101 — subscribe primitive
          </span>
        </div>
        <SudoSubscribeForm />
      </div>
    </main>
  );
}
