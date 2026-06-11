"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import toast from "react-hot-toast";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// ─── Hardcoded config (mirrors payment.config.ts exactly) ─────────────────────

const YEARLY_DISCOUNT_PERCENT = 17;

const FREE_PLAN = {
  name: "Free",
  description: "For personal projects and exploration.",
  features: [
    "Up to 3 projects",
    "Basic analytics",
    "Community support",
    "1GB storage",
  ],
  cta: "Get started free",
};

const PLANS = [
  {
    key: "pro",
    name: "Pro",
    description: "For individuals who need more.",
    price: { monthly: 9, yearly: 90 },
    features: [
      "Everything in Free",
      "Unlimited projects",
      "Priority support",
      "Advanced analytics",
      "API access",
      "10GB storage",
    ],
    highlighted: false,
    badge: undefined as string | undefined,
  },
  {
    key: "max",
    name: "Max",
    description: "For teams that need everything.",
    price: { monthly: 29, yearly: 290 },
    features: [
      "Everything in Pro",
      "Unlimited team members",
      "Custom integrations",
      "Dedicated support",
      "SLA guarantee",
      "Unlimited storage",
    ],
    highlighted: true,
    badge: "Most popular" as string | undefined,
  },
];

type BillingPeriod = "monthly" | "yearly";

type Plan = (typeof PLANS)[number];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatMonthlyPrice(plan: Plan, billing: BillingPeriod): string {
  if (billing === "monthly") return String(plan.price.monthly);
  const monthly = plan.price.yearly / 12;
  return Number.isInteger(monthly) ? String(monthly) : monthly.toFixed(2);
}

function handleCheckout(planName: string) {
  toast.success(`Redirecting to ${planName} checkout... (preview-only)`, {
    position: "top-center",
  });
}

// ─── Plan card ────────────────────────────────────────────────────────────────

function PlanCard({ plan, billing }: { plan: Plan; billing: BillingPeriod }) {
  const cardContent = (
    <div
      className={`relative flex h-full flex-col rounded-2xl bg-card p-8 ${
        !plan.highlighted
          ? "border border-border shadow-sm transition-shadow hover:shadow-md"
          : "ring-2 ring-primary"
      }`}
    >
      <div className="mb-6 flex items-start justify-between gap-3">
        <div className="space-y-1.5">
          <h2 className="text-xl font-semibold tracking-tight">{plan.name}</h2>
          <p className="text-[15px] text-muted-foreground">
            {plan.description}
          </p>
        </div>
      </div>

      <div className="mb-1 flex items-end gap-1">
        <span
          className={`text-5xl font-bold tracking-tighter tabular-nums ${
            plan.highlighted
              ? "bg-gradient-to-br from-primary to-primary/60 bg-clip-text text-transparent"
              : ""
          }`}
        >
          ${formatMonthlyPrice(plan, billing)}
        </span>
        <span className="mb-2 text-sm text-muted-foreground">/ mo</span>
      </div>
      <p
        className={`mb-8 text-[13px] text-muted-foreground ${
          billing !== "yearly" ? "invisible" : ""
        }`}
      >
        Billed ${plan.price.yearly} / year — save {YEARLY_DISCOUNT_PERCENT}%
      </p>

      <div
        className={`mb-6 h-px w-full ${
          plan.highlighted ? "bg-primary/20" : "bg-border/60"
        }`}
      />

      <ul className="mb-8 flex-1 space-y-3.5">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3">
            <span
              className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full ${
                plan.highlighted ? "bg-primary/15" : "bg-muted"
              }`}
            >
              <Check
                className={`h-2.5 w-2.5 ${
                  plan.highlighted ? "text-primary" : "text-muted-foreground"
                }`}
              />
            </span>
            <span className="text-[15px] leading-snug text-muted-foreground">
              {f}
            </span>
          </li>
        ))}
      </ul>

      <Button
        onClick={() => handleCheckout(plan.name)}
        className={`h-11 w-full rounded-xl text-[15px] ${
          plan.highlighted ? "shadow-lg shadow-primary/30" : ""
        }`}
      >
        Get {plan.name}
      </Button>
    </div>
  );

  if (!plan.highlighted) return cardContent;

  return (
    <div className="relative">
      {plan.badge && (
        <div className="absolute -top-4 left-0 right-0 z-10 flex justify-center">
          <span className="rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground shadow-sm">
            {plan.badge}
          </span>
        </div>
      )}
      {cardContent}
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function SudoPayments() {
  const [billing, setBilling] = useState<BillingPeriod>("monthly");

  return (
    <main className="min-h-screen bg-background px-4 py-20">
      <div className="mx-auto max-w-5xl space-y-14">
        {/* ── Header ───────────────────────────────────────────────────────── */}
        <div className="relative space-y-6 text-center">
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
              <span className="text-sm font-medium text-primary-foreground">
                Plans & Pricing
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-5xl font-bold tracking-tighter sm:text-6xl">
              Simple, transparent pricing
            </h1>
            <p className="mx-auto max-w-sm text-base text-muted-foreground">
              Start free. Upgrade when you need more.
              <br />
              No hidden fees, no surprise bills.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="inline-flex items-center gap-1 rounded-xl border border-border bg-muted/30 p-1">
              {(["monthly", "yearly"] as BillingPeriod[]).map((period) => (
                <button
                  key={period}
                  onClick={() => setBilling(period)}
                  className="relative rounded-lg px-5 py-2.5 text-sm font-medium"
                >
                  <span
                    aria-hidden
                    className={`absolute inset-0 rounded-lg bg-primary shadow-sm transition-opacity duration-200 ${
                      billing === period ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span
                    className={`relative flex items-center gap-2 transition-colors duration-200 ${
                      billing === period
                        ? "text-primary-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    {period === "monthly" ? (
                      "Monthly"
                    ) : (
                      <>
                        Yearly
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[12px] font-semibold transition-colors duration-200 ${
                            billing === "yearly"
                              ? "bg-primary-foreground/25 text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          -{YEARLY_DISCOUNT_PERCENT}%
                        </span>
                      </>
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Cards ────────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Free tier */}
          <div className="relative flex flex-col rounded-2xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md">
            <div className="mb-6 space-y-1.5">
              <h2 className="text-xl font-semibold tracking-tight">
                {FREE_PLAN.name}
              </h2>
              <p className="text-[15px] text-muted-foreground">
                {FREE_PLAN.description}
              </p>
            </div>
            <div className="mb-1 flex items-end gap-1">
              <span className="text-5xl font-bold tracking-tighter tabular-nums">
                $0
              </span>
              <span className="mb-2 text-sm text-muted-foreground">/ mo</span>
            </div>
            <p className="invisible mb-8 text-[13px] text-muted-foreground">
              placeholder
            </p>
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
              onClick={() =>
                toast.success("Starting free trial... (preview-only)", {
                  position: "top-center",
                })
              }
              className="h-11 w-full rounded-xl text-[15px]"
            >
              {FREE_PLAN.cta}
            </Button>
          </div>

          {PLANS.map((plan) => (
            <PlanCard key={plan.key} plan={plan} billing={billing} />
          ))}
        </div>
      </div>
    </main>
  );
}
