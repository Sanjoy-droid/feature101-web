"use client";

import Link from "next/link";
import { useState } from "react";

const FREE_FEATURES = ["like", "follow", "counter"];
const YEARLY_FEATURES = [
  "All Pro features",
  "All future features the moment they drop",
  "License key delivered instantly",
  "Renews automatically each year",
  "Cancel anytime",
];
const LIFETIME_FEATURES = [
  "Everything in Yearly — forever",
  "All future features the moment they drop",
  "License key delivered instantly",
  "No subscription. No renewal. No lock-in.",
  "You own every line of code",
];

type Plan = "yearly" | "lifetime";

export default function PricingPage() {
  const [loading, setLoading] = useState<Plan | null>(null);
  const [email, setEmail] = useState("");

  async function handleUpgrade(plan: Plan) {
    if (!email) return;
    setLoading(plan);

    const productId =
      plan === "lifetime"
        ? process.env.NEXT_PUBLIC_DODO_PRO_PRODUCT_ID
        : process.env.NEXT_PUBLIC_DODO_YEARLY_PRODUCT_ID;

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product_cart: [{ product_id: productId, quantity: 1 }],
          customer: { email, name: email },
        }),
      });
      const { checkout_url, error } = await res.json();
      if (error || !checkout_url) {
        alert("Something went wrong. Please try again.");
        setLoading(null);
        return;
      }
      window.location.href = checkout_url;
    } catch {
      alert("Something went wrong. Please try again.");
      setLoading(null);
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-24">
      <div className="max-w-3xl w-full space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-bold tracking-tight">Simple pricing.</h1>
          <p className="text-muted-foreground text-lg">
            Pick your plan. Own the code.
          </p>
        </div>

        {/* Email input — shared across plans */}
        <div className="max-w-sm mx-auto">
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && email && handleUpgrade("lifetime")
            }
            className="w-full border border-border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30 bg-background"
          />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Free */}
          <div className="border border-border rounded-xl p-6 space-y-4">
            <div>
              <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">
                Free
              </p>
              <p className="text-3xl font-bold mt-1">$0</p>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {FREE_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> {f}
                </li>
              ))}
            </ul>
            <Link
              href="/docs/features"
              className="block text-center border border-border rounded-lg py-2 text-sm hover:bg-muted transition"
            >
              Browse free features
            </Link>
          </div>

          {/* Yearly */}
          <div className="border border-border rounded-xl p-6 space-y-4">
            <div>
              <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">
                Yearly
              </p>
              <p className="text-3xl font-bold mt-1">
                $19{" "}
                <span className="text-base font-normal text-muted-foreground">
                  /yr
                </span>
              </p>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {YEARLY_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> {f}
                </li>
              ))}
            </ul>
            {/* Yearly button */}
            <button
              onClick={() => handleUpgrade("yearly")}
              disabled={!!loading || !email}
              className={`w-full border border-border font-semibold py-2 rounded-lg hover:bg-muted transition text-sm
    ${loading && loading !== "yearly" ? "opacity-40 cursor-not-allowed" : ""}
    ${!email ? "opacity-40 cursor-not-allowed" : ""}
  `}
            >
              {loading === "yearly" ? "Redirecting..." : "Get Yearly — $19/yr"}
            </button>
          </div>

          {/* Lifetime */}
          <div className="border border-white/20 rounded-xl p-6 space-y-4 bg-white text-black">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider opacity-60">
                Lifetime
              </p>
              <p className="text-3xl font-bold mt-1">
                $49{" "}
                <span className="text-base font-normal opacity-60">
                  one-time
                </span>
              </p>
            </div>
            <ul className="space-y-2 text-sm opacity-80">
              {LIFETIME_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="text-green-600">✓</span> {f}
                </li>
              ))}
            </ul>
            {/* Lifetime button */}
            <button
              onClick={() => handleUpgrade("lifetime")}
              disabled={!!loading || !email}
              className={`w-full bg-black text-white font-semibold py-2 rounded-lg hover:bg-black/80 transition text-sm
    ${loading && loading !== "lifetime" ? "opacity-40 cursor-not-allowed" : ""}
    ${!email ? "opacity-40 cursor-not-allowed" : ""}
  `}
            >
              {loading === "lifetime" ? "Redirecting..." : "Get Lifetime — $49"}
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          License key emailed instantly after payment ·{" "}
          <a href="mailto:support@feature101.xyz" className="underline">
            support@feature101.xyz
          </a>
        </p>
      </div>
    </main>
  );
}
