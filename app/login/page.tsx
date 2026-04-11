"use client";
import { useState } from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { GitPullRequestArrowIcon } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
      <div className="dot-grid absolute inset-0 pointer-events-none" />
      <div className="hero-glow absolute inset-0 pointer-events-none" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />

      <div className="relative z-10 w-full max-w-sm animate-fade-in-up">
        {/* logo */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="logo-icon-wrap w-8 h-8 rounded-lg border border-primary/20 bg-primary/10 flex items-center justify-center">
            <GitPullRequestArrowIcon className="h-4 w-4 " />
          </div>
          <span className="font-mono text-sm font-medium tracking-tight">
            feature101
          </span>
        </div>

        <Card>
          {sent ? (
            <CardContent className="pt-6 text-center space-y-3">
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
              <CardTitle className="text-lg">Check your inbox</CardTitle>
              <CardDescription className="leading-relaxed">
                We sent a sign-in link to{" "}
                <span className="text-foreground font-medium">{email}</span>. It
                expires in 5 minutes.
              </CardDescription>
              <button
                onClick={() => {
                  setSent(false);
                  setEmail("");
                }}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
              >
                Use a different email
              </button>
            </CardContent>
          ) : (
            <>
              <CardHeader>
                <CardTitle>Sign in</CardTitle>
                <CardDescription>
                  We&apos;ll send a magic link to your email.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <form onSubmit={handleSubmit} className="space-y-3">
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoFocus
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
                  <p className="text-xs text-destructive text-center">
                    {error}
                  </p>
                )}

                <p className="text-xs text-muted-foreground text-center leading-relaxed pt-1">
                  Only yearly subscribers have dashboard access.{" "}
                  <a
                    href="/pricing"
                    className="underline underline-offset-4 hover:text-foreground transition-colors"
                  >
                    View plans →
                  </a>
                </p>
              </CardContent>
            </>
          )}
        </Card>
      </div>
    </main>
  );
}
