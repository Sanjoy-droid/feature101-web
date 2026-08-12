import Link from "next/link";
import { ArrowLeft, Search, TerminalSquare } from "lucide-react";

const linkButton =
  "inline-flex h-9 items-center justify-center gap-1 rounded-md px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center gap-8 overflow-hidden px-4">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[120px]"
      />

      <div className="relative flex items-center gap-2">
        <span className="text-lg font-semibold tracking-tight">
          feature
          <span className="font-mono text-brand tracking-normal">101</span>
        </span>
      </div>

      <div className="relative text-center">
        <h1 className="text-8xl font-bold tracking-tighter text-brand sm:text-9xl">
          404
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          This page doesn&apos;t exist. Maybe the feature hasn&apos;t been built
          yet.
        </p>
      </div>

      {/* fake terminal, on-brand with the CLI */}
      <div className="relative w-full max-w-md rounded-lg border border-border bg-card font-mono text-sm shadow-sm">
        <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          <span className="ml-2 flex items-center gap-1.5 text-xs text-muted-foreground">
            <TerminalSquare className="h-3.5 w-3.5" data-icon="inline-start" />
            zsh
          </span>
        </div>
        <div className="space-y-1.5 px-4 py-3">
          <p className="text-foreground">
            <span className="text-brand">$</span> npx feature101@latest add
            not-found
          </p>
          <p className="text-destructive">
            ✗ Error: feature not found in registry
          </p>
          <p className="text-muted-foreground">
            → run <span className="text-foreground">feature101 list</span> to
            see what&apos;s available
          </p>
        </div>
      </div>

      <div className="relative flex gap-3">
        <Link
          href="/"
          className={`${linkButton} border border-border bg-background hover:bg-accent hover:text-accent-foreground`}
        >
          <ArrowLeft className="h-4 w-4" data-icon="inline-start" />
          Home
        </Link>
        <Link
          href="/docs/features"
          className={`${linkButton} bg-brand text-brand-foreground hover:bg-brand/90`}
        >
          <Search className="h-4 w-4" data-icon="inline-start" />
          Browse Features
        </Link>
      </div>
    </div>
  );
}
