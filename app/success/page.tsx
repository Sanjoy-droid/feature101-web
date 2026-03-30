// feature101-web/app/success/page.tsx

import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center space-y-6">
      <div className="text-5xl">🎉</div>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">You&apos;re in.</h1>
        <p className="text-muted-foreground max-w-sm">
          Your license key is on its way to your inbox. Check spam if it
          doesn&apos;t arrive in 2 minutes.
        </p>
      </div>
      <div className="bg-muted rounded-lg px-6 py-4 text-left space-y-2 text-sm font-mono w-full max-w-sm">
        <p className="text-muted-foreground"># Add to your project .env</p>
        <p>FEATURE101_KEY=feat101_...</p>
        <p className="text-muted-foreground mt-2"># Then run any pro feature</p>
        <p>npx feature101@latest add checkout</p>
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
