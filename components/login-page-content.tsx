"use client";
import { ArrowLeft, Binary } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { LoginForm } from "@/components/login-form";

export function LoginPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackURL =
    searchParams.get("next") === "pricing" ? "/pricing" : "/dashboard";

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-muted px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-muted/70"
          >
            <ArrowLeft className="size-4" />
            Back
          </button>
          <span className="h-4 w-px bg-border" />
          <Link href="/" className="flex items-center">
            <span className="text-lg font-semibold tracking-tight">
              feature
              <span className="font-mono text-brand opacity-100 brightness-125">
                101
              </span>
            </span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm callbackURL={callbackURL} />
          </div>
        </div>
      </div>
      <div className="relative hidden items-center justify-center overflow-hidden border-l border-border bg-muted lg:flex">
        <div className="dot-grid absolute inset-0" />
        <div className="login-orb" aria-hidden="true" />
        <Binary
          className="relative z-10 size-32 text-muted-foreground/70"
          strokeWidth={1}
        />
      </div>
    </div>
  );
}
