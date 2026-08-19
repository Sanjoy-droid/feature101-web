"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginSchema } from "@/lib/auth.schema";

type Status = "idle" | "loading" | "sent" | "error";

export function LoginForm({
  className,
  callbackURL = "/dashboard",
  ...props
}: React.ComponentProps<"form"> & { callbackURL?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [fieldError, setFieldError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = loginSchema.safeParse({ email });
    if (!parsed.success) {
      setFieldError(parsed.error.issues[0]?.message ?? "Invalid email");
      setStatus("error");
      return;
    }
    setFieldError(null);
    setStatus("loading");
    const { error } = await authClient.signIn.magicLink({
      email: parsed.data.email,
      callbackURL,
    });
    setStatus(error ? "error" : "sent");
  }

  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      onSubmit={handleSubmit}
      noValidate
      aria-busy={status === "loading"}
      {...props}
    >
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-2xl font-bold">Sign in to feature101</h1>
        <p className="text-sm text-balance text-muted-foreground">
          Enter your email — we&apos;ll send you a login link.
        </p>
      </div>
      {status === "error" && (
        <p className="text-sm text-center text-destructive">
          {fieldError ?? "Something went wrong. Try again."}
        </p>
      )}
      {status === "sent" ? (
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-emerald-400">
            ✓ Check your email — link sent to {email}
          </p>
          <p className="text-xs text-muted-foreground">
            Can&apos;t find it? Check your spam or promotions folder.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setEmail("");
            }}
            className="cursor-pointer text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            Use a different email
          </button>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldError) setFieldError(null);
              }}
              disabled={status === "loading"}
              required
            />
          </div>
          <Button
            type="submit"
            className="w-full"
            disabled={status === "loading"}
          >
            {status === "loading" ? (
              <>Sending…</>
            ) : (
              <>
                Send magic link
                <ArrowRight className="size-4" />
              </>
            )}
          </Button>
        </>
      )}
    </form>
  );
}
