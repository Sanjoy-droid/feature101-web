"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { createProCheckoutAction } from "@/lib/pro.actions";
import { FREE_PLAN, PRO_PLAN } from "@/lib/pro.config";

export function ProPricingCards({ isPro }: { isPro: boolean }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleBuy() {
    setIsLoading(true);
    setError(null);
    try {
      const { checkoutUrl } = await createProCheckoutAction();
      window.location.href = checkoutUrl;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Checkout failed. Please try again.",
      );
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {/* Free */}
      <div className="flex flex-col rounded-2xl border border-border bg-card p-8 shadow-sm">
        <div className="mb-6 space-y-1.5">
          <h2 className="text-xl font-semibold tracking-tight">
            {FREE_PLAN.name}
          </h2>
          <p className="text-[15px] text-muted-foreground">
            {FREE_PLAN.description}
          </p>
        </div>
        <div className="mb-8 text-5xl font-bold tracking-tighter tabular-nums">
          {FREE_PLAN.price}
        </div>
        <div className="mb-6 h-px w-full bg-border/60" />
        <ul className="mb-8 flex-1 space-y-3.5">
          {FREE_PLAN.features.map((f) => (
            <li key={f} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-muted">
                <Check className="h-2.5 w-2.5 text-muted-foreground" />
              </span>
              <span className="text-[15px] leading-snug text-muted-foreground">
                {f}
              </span>
            </li>
          ))}
        </ul>
        <Button
          variant="outline"
          className="h-11 w-full rounded-xl text-[15px]"
          disabled
        >
          Included
        </Button>
      </div>

      {/* Pro */}
      <div className="relative flex flex-col rounded-2xl bg-card p-8 ring-2 ring-primary">
        <div className="absolute -top-4 left-0 right-0 flex justify-center">
          <span className="rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground shadow-sm">
            One-time
          </span>
        </div>
        <div className="mb-6 flex items-start justify-between gap-3">
          <div className="space-y-1.5">
            <h2 className="text-xl font-semibold tracking-tight">
              {PRO_PLAN.name}
            </h2>
            <p className="text-[15px] text-muted-foreground">
              {PRO_PLAN.description}
            </p>
          </div>
          {isPro && (
            <Badge
              variant="secondary"
              className="shrink-0 border border-primary/20 bg-primary/10 text-primary text-xs"
            >
              Active
            </Badge>
          )}
        </div>
        <div className="mb-1 flex items-end gap-1">
          <span className="text-5xl font-bold tracking-tighter tabular-nums bg-gradient-to-br from-primary to-primary/60 bg-clip-text text-transparent">
            {PRO_PLAN.price}
          </span>
          <span className="mb-2 text-sm text-muted-foreground">once</span>
        </div>
        <p className="mb-8 text-[13px] text-muted-foreground">
          Pay once. No renewal, no expiry.
        </p>
        <div className="mb-6 h-px w-full bg-primary/20" />
        <ul className="mb-8 flex-1 space-y-3.5">
          {PRO_PLAN.features.map((f) => (
            <li key={f} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-primary/15">
                <Check className="h-2.5 w-2.5 text-primary" />
              </span>
              <span className="text-[15px] leading-snug text-muted-foreground">
                {f}
              </span>
            </li>
          ))}
        </ul>

        {isPro ? (
          <Button
            variant="outline"
            className="h-11 w-full rounded-xl text-[15px]"
            disabled
          >
            You own Pro
          </Button>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Button
              onClick={handleBuy}
              disabled={isLoading}
              className="h-11 w-full rounded-xl text-[15px] shadow-lg shadow-primary/30"
            >
              {isLoading ? "Redirecting..." : `Buy Pro — ${PRO_PLAN.price}`}
            </Button>
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
