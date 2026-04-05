// feature101-web/app/success/page.tsx

"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

function SuccessContent() {
  const params = useSearchParams();
  const status = params.get("status");
  const email = params.get("email");

  // Payment failed or was cancelled
  if (status && status !== "succeeded" && status !== "active") {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center space-y-6">
        <div className="text-5xl">😕</div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Payment didn&apos;t go through</h1>
          <p className="text-muted-foreground max-w-sm">
            Status: <span className="font-mono text-sm">{status}</span>. Nothing
            was charged. You can try again below.
          </p>
        </div>
        <Link
          href="/pricing"
          className="bg-white text-black font-semibold px-6 py-3 rounded-lg hover:bg-white/90 transition text-sm"
        >
          Try again →
        </Link>
      </main>
    );
  }

  // Payment succeeded
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center space-y-6">
      <div className="text-5xl">🎉</div>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">You&apos;re in.</h1>
        <p className="text-muted-foreground max-w-sm">
          Your license key is on its way to{" "}
          <span className="font-mono text-sm">{email ?? "your inbox"}</span>.
          Check spam if it doesn&apos;t arrive in 2 minutes.
        </p>
      </div>
      <div className="bg-muted rounded-lg px-6 py-4 text-left space-y-2 text-sm font-mono w-full max-w-sm">
        <p className="text-muted-foreground"># Add to your project .env</p>
        <p>FEATURE101_KEY=feat101_...</p>
        <p className="text-muted-foreground mt-2"># Then run any pro feature</p>
        <p>npx feature101@latest add bookmark</p>
      </div>
      <Link
        href="/docs/features"
        className="text-sm underline text-muted-foreground"
      >
        Browse all features →
      </Link>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense>
      <SuccessContent />
    </Suspense>
  );
}
