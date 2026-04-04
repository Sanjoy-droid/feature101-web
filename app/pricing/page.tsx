// feature101-web/app/pricing/page.tsx

"use client";

import Link from "next/link";
import { useState } from "react";

const FREE_FEATURES = ["like", "follow", "counter"];
const PRO_FEATURES = [
  "Everything in Free — forever",
  "All future features the moment they drop",
  "License key delivered to your inbox instantly",
  "No subscription. No renewal. No lock-in.",
  "You own every line of code",
];

export default function PricingPage() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");

  async function handleUpgrade() {
    if (!email) return;
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product_cart: [
            {
              product_id: process.env.NEXT_PUBLIC_DODO_PRO_PRODUCT_ID,
              quantity: 1,
            },
          ],
          customer: {
            email,
            name: email, // you don't collect name, so email as fallback is fine
          },
        }),
      });
      const { checkout_url, error } = await res.json(); // adapter returns checkout_url directly
      if (error || !checkout_url) {
        alert("Something went wrong. Please try again.");
        setLoading(false);
        return;
      }
      window.location.href = checkout_url;
    } catch {
      alert("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-24">
      <div className="max-w-lg w-full space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-bold tracking-tight">Simple pricing.</h1>
          <p className="text-muted-foreground text-lg">
            One payment. Every feature. Forever.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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

          {/* Pro */}
          <div className="border border-white/20 rounded-xl p-6 space-y-4 bg-white text-black">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider opacity-60">
                Pro
              </p>
              <p className="text-3xl font-bold mt-1">
                $49{" "}
                <span className="text-base font-normal opacity-60">
                  one-time
                </span>
              </p>
            </div>
            <ul className="space-y-2 text-sm opacity-80">
              {PRO_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="text-green-600">✓</span> {f}
                </li>
              ))}
            </ul>
            <div className="space-y-2">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleUpgrade()}
                className="w-full border border-black/20 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/30 bg-white"
              />
              <button
                onClick={handleUpgrade}
                disabled={loading || !email}
                className="w-full bg-black text-white font-semibold py-2 rounded-lg hover:bg-black/80 transition disabled:opacity-40 text-sm"
              >
                {loading ? "Redirecting to checkout..." : "Get Pro — $49"}
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          License key emailed instantly after payment · Lost your key? Email{" "}
          <a href="mailto:support@feature101.xyz" className="underline">
            support@feature101.xyz
          </a>
        </p>
      </div>
    </main>
  );
}
