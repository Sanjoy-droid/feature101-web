import { Binary } from "lucide-react";
import { MagicLinkForm } from "@/features/auth";

export default function LoginPage() {
  return (
    <div className="container flex items-center justify-center py-24 md:py-32">
      <div className="w-full max-w-sm flex flex-col items-center gap-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border/40 bg-muted/30">
          <Binary className="h-6 w-6 text-brand" strokeWidth={1.5} />
        </div>

        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Sign in to feature101
          </h1>
          <p className="text-sm text-muted-foreground">
            Enter your email and we&apos;ll send you a magic link
          </p>
        </div>

        <div className="w-full">
          <MagicLinkForm />
        </div>
      </div>
    </div>
  );
}
