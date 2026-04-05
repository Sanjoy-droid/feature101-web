import Link from "next/link";

export function ProGate() {
  return (
    <div className="relative rounded-xl border border-brand/20 bg-brand/5 p-8 text-center space-y-4 overflow-hidden">
      {/* subtle glow */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-brand/5 to-transparent pointer-events-none" />

      <div className="relative space-y-1">
        <p className="text-xs font-medium uppercase tracking-widest text-brand/60">
          Pro Feature
        </p>
        <p className="text-lg font-semibold tracking-tight">
          Get access to this feature
        </p>
        <p className="text-sm text-muted-foreground max-w-xs mx-auto">
          One payment. Every feature. Forever. License key delivered instantly.
        </p>
      </div>

      <div className="relative flex flex-col items-center gap-2">
        <Link
          href="/pricing"
          className="inline-flex items-center gap-2 bg-brand text-primary-foreground font-semibold px-5 py-2 rounded-lg text-sm hover:opacity-90 transition"
        >
          Get Pro — $49
        </Link>
        <p className="text-xs text-muted-foreground">
          No subscription · You own the code
        </p>
      </div>
    </div>
  );
}
