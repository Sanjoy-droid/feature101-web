"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type State = "idle" | "loading" | "success" | "error";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || state === "loading" || state === "success") return;
    setState("loading");
    // Replace with your real waitlist endpoint.
    await new Promise((r) => setTimeout(r, 900));
    setState("success");
  };

  if (state === "success") {
    return (
      <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/8 px-5 py-3 text-sm text-emerald-600 dark:text-emerald-400">
        <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
        <span>
          You&apos;re on the list — we&apos;ll ping you when new features land.
        </span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-sm flex-col gap-2.5 sm:flex-row"
    >
      <Input
        type="email"
        placeholder="you@yourproject.dev"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        disabled={state === "loading"}
        aria-label="Email for waitlist"
        autoComplete="email"
        className={cn(
          "h-11 flex-1 rounded-xl border-border/60 bg-card text-sm placeholder:text-muted-foreground/40",
          "focus-visible:ring-brand/40 focus-visible:border-brand/50",
        )}
      />
      <Button
        type="submit"
        disabled={state === "loading" || !email}
        className="group h-11 rounded-xl px-5 text-sm font-semibold
          bg-primary text-primary-foreground
          shadow-[0_0_12px_-4px_oklch(0.6_0.15_265/30%)]
          hover:brightness-110 hover:-translate-y-px
          active:translate-y-0 transition-all duration-150 ease-out
          disabled:opacity-50 disabled:pointer-events-none"
      >
        {state === "loading" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <>
            Notify me
            <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </>
        )}
      </Button>
    </form>
  );
}
