"use client";

import { useState } from "react";
import {
  Mail,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Lock,
  Sparkles,
  UserPlus,
  LogIn,
} from "lucide-react";

type Tab = "signin" | "signup";
type Phase = "idle" | "loading" | "sent";

export default function SudoAuth() {
  const [tab, setTab] = useState<Tab>("signin");
  const [email, setEmail] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || phase === "loading") return;
    setPhase("loading");
    await new Promise((r) => setTimeout(r, 1200));
    setPhase("sent");
  };

  const reset = () => {
    setPhase("idle");
    setEmail("");
  };

  const switchTab = (t: Tab) => {
    setTab(t);
    reset();
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      {/* Ambient glow */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, oklch(0.6 0.15 265 / 12%), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-sm">
        {/* Logo / brand */}
        <div className="mb-8 text-center">
          <div
            className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border"
            style={{
              background: "oklch(0.6 0.15 265 / 12%)",
              borderColor: "oklch(0.6 0.15 265 / 28%)",
              boxShadow: "0 0 20px -4px oklch(0.6 0.15 265 / 25%)",
            }}
          >
            <Lock
              className="h-5 w-5"
              style={{ color: "oklch(0.6 0.15 265)" }}
            />
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            {tab === "signin" ? "Welcome back" : "Create an account"}
          </h1>
          <p
            className="mt-1 text-sm"
            style={{ color: "var(--muted-foreground)" }}
          >
            {tab === "signin"
              ? "Sign in with a magic link — no password needed"
              : "Get started with a magic link"}
          </p>
        </div>

        {/* Card */}
        <div
          className="overflow-hidden rounded-2xl border"
          style={{
            background: "var(--card)",
            borderColor: "oklch(0.6 0.15 265 / 18%)",
            boxShadow:
              "0 0 0 1px oklch(0.6 0.15 265 / 6%), 0 24px 48px -12px oklch(0 0 0 / 30%)",
          }}
        >
          {/* Tabs */}
          <div
            className="flex border-b"
            style={{ borderColor: "oklch(0.6 0.15 265 / 12%)" }}
          >
            {(
              [
                { id: "signin" as Tab, label: "Sign in", Icon: LogIn },
                { id: "signup" as Tab, label: "Sign up", Icon: UserPlus },
              ] as const
            ).map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => switchTab(id)}
                className="relative flex flex-1 items-center justify-center gap-2 py-3.5 text-sm font-medium transition-colors duration-150"
                style={{
                  color:
                    tab === id
                      ? "oklch(0.6 0.15 265)"
                      : "var(--muted-foreground)",
                  background:
                    tab === id ? "oklch(0.6 0.15 265 / 5%)" : "transparent",
                }}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
                {tab === id && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-px"
                    style={{ background: "oklch(0.6 0.15 265)" }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Body */}
          <div className="p-6">
            {phase === "sent" ? (
              /* ── Success state ── */
              <div className="flex flex-col items-center gap-4 py-4 text-center">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-full"
                  style={{
                    background: "oklch(0.65 0.18 150 / 12%)",
                    border: "1px solid oklch(0.65 0.18 150 / 25%)",
                  }}
                >
                  <CheckCircle2
                    className="h-6 w-6"
                    style={{ color: "oklch(0.65 0.18 150)" }}
                  />
                </div>
                <div>
                  <p className="font-semibold tracking-tight">
                    Check your inbox
                  </p>
                  <p
                    className="mt-1 text-sm"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    We sent a magic link to{" "}
                    <span
                      className="font-medium"
                      style={{ color: "var(--foreground)" }}
                    >
                      {email}
                    </span>
                  </p>
                </div>
                <div
                  className="w-full rounded-xl border px-4 py-3 text-left font-mono text-xs leading-relaxed"
                  style={{
                    background: "oklch(0.13 0.02 280)",
                    borderColor: "oklch(0.25 0.03 280 / 50%)",
                    color: "oklch(0.55 0.05 280)",
                  }}
                >
                  <span style={{ color: "oklch(0.6 0.15 265)" }}>from</span>
                  {': "feature101 <noreply@feature101.xyz>"'}
                  <br />
                  <span style={{ color: "oklch(0.6 0.15 265)" }}>to</span>
                  {`: "${email}"`}
                  <br />
                  <span style={{ color: "oklch(0.72 0.18 150)" }}>
                    ✓ magic link sent · expires in 5m
                  </span>
                </div>
                <button
                  onClick={reset}
                  className="text-xs transition-colors"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  Use a different email
                </button>
              </div>
            ) : (
              /* ── Form ── */
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="text-xs font-medium"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <Mail
                      className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                      style={{ color: "var(--muted-foreground)", opacity: 0.5 }}
                    />
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@yourproject.dev"
                      required
                      disabled={phase === "loading"}
                      className="w-full rounded-xl py-2.5 pl-9 pr-3 text-sm outline-none transition-all disabled:opacity-50"
                      style={{
                        background: "var(--background)",
                        border: `1px solid ${email ? "oklch(0.6 0.15 265 / 35%)" : "var(--border)"}`,
                        color: "var(--foreground)",
                        boxShadow: email
                          ? "0 0 0 3px oklch(0.6 0.15 265 / 8%)"
                          : "none",
                      }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!email || phase === "loading"}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-50 hover:-translate-y-px active:translate-y-0"
                  style={{
                    background: "oklch(0.6 0.15 265)",
                    color: "oklch(0.14 0.02 280)",
                    boxShadow:
                      "0 0 14px -3px oklch(0.6 0.15 265 / 40%), 0 1px 3px oklch(0 0 0 / 15%)",
                  }}
                >
                  {phase === "loading" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5" />
                      {tab === "signin" ? "Send magic link" : "Create account"}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>

                <p
                  className="text-center text-[11px] leading-relaxed"
                  style={{ color: "var(--muted-foreground)", opacity: 0.6 }}
                >
                  No password required. Click the link in your email to{" "}
                  {tab === "signin" ? "sign in" : "verify your account"}.
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Code snippet below card */}
        <div
          className="mt-4 rounded-xl border px-4 py-3 font-mono text-[10px] leading-relaxed"
          style={{
            background: "oklch(0.13 0.02 280)",
            borderColor: "oklch(0.25 0.03 280 / 40%)",
            color: "oklch(0.55 0.05 280)",
          }}
        >
          <span style={{ color: "oklch(0.62 0.15 200)" }}>import</span>
          <span style={{ color: "oklch(0.68 0.05 280)" }}>
            {" { useAuth } "}
          </span>
          <span style={{ color: "oklch(0.62 0.15 200)" }}>from</span>
          <span style={{ color: "oklch(0.75 0.18 150)" }}>
            {' "@/features/auth"'}
          </span>
          <br />
          <span style={{ color: "oklch(0.45 0.05 280)" }}>
            {"// magic link · session management · route protection"}
          </span>
        </div>

        <p
          className="mt-3 text-center text-[10px]"
          style={{ color: "oklch(0.6 0.15 265 / 45%)" }}
        >
          ↑ interactive — try entering an email
        </p>
      </div>
    </div>
  );
}
