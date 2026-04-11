"use client";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GitPullRequestArrowIcon } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { data: session } = authClient.useSession();

  useEffect(() => {
    if (session) router.replace("/dashboard");
  }, [session, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await authClient.signIn.magicLink({
      email,
      callbackURL: "/dashboard",
      errorCallbackURL: "/login?error=invalid",
    });
    setLoading(false);
    if (error) {
      setError("Something went wrong. Please try again.");
    } else {
      setSent(true);
    }
  }

  return (
    <main className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 overflow-hidden">
      {/* background */}
      <div className="dot-grid absolute inset-0 pointer-events-none" />
      <div className="hero-glow absolute inset-0 pointer-events-none" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />

      <div className="relative z-10 w-full max-w-sm animate-fade-in-up">
        {/* logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="logo-icon-wrap w-8 h-8 rounded-lg border border-primary/20 bg-primary/8 flex items-center justify-center">
            <GitPullRequestArrowIcon className="w-4 h-4 " />
          </div>
          <span className="font-mono text-sm font-medium tracking-tight">
            feature101
          </span>
        </div>

        {/* card */}
        <div className="rounded-xl border border-border bg-card p-8 shadow-sm">
          {sent ? (
            <div className="text-center space-y-3 animate-fade-in-up">
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-primary"
                >
                  <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold">Check your inbox</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We sent a sign-in link to{" "}
                <span className="text-foreground font-medium">{email}</span>. It
                expires in 5 minutes.
              </p>
              <button
                onClick={() => {
                  setSent(false);
                  setEmail("");
                }}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors mt-2 underline underline-offset-4"
              >
                Use a different email
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6 space-y-1">
                <h1 className="text-xl font-semibold tracking-tight">
                  Sign in
                </h1>
                <p className="text-sm text-muted-foreground">
                  We&apos;ll send a magic link to your email.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoFocus
                  className="h-10"
                />
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full glow-button"
                >
                  {loading ? "Sending…" : "Send sign-in link"}
                </Button>
              </form>

              {error && (
                <p className="mt-3 text-xs text-destructive text-center">
                  {error}
                </p>
              )}

              <p className="mt-6 text-xs text-muted-foreground text-center leading-relaxed">
                Only yearly subscribers have dashboard access.{" "}
                <a
                  href="/pricing"
                  className="underline underline-offset-4 hover:text-foreground transition-colors"
                >
                  View plans →
                </a>
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
