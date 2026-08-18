import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { CopyCommandButton } from "@/components/copy-command-button";
import Link from "next/link";
import { KeyRound, ArrowRight } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const license = await prisma.license.findUnique({
    where: { userId: session.user.id },
  });

  const expiresAt = license?.expiresAt
    ? new Date(license.expiresAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  const planLabel =
    license?.plan === "PRO_LIFETIME" ? "Pro Lifetime" : "Pro Yearly";

  return (
    <main className="relative min-h-[calc(100vh-4rem)] px-4 py-16">
      <div className="dot-grid absolute inset-0 pointer-events-none opacity-50" />
      <div className="hero-glow absolute inset-0 pointer-events-none" />

      <div className="relative z-10 container max-w-2xl mx-auto animate-fade-in-up">
        {/* header */}
        <div className="mb-8">
          <p className="text-xs text-muted-foreground font-mono mb-1.5 tracking-wide">
            {session.user.email}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        </div>

        {!license ? (
          <FreeTierState />
        ) : (
          <ProTierState
            license={license}
            planLabel={planLabel}
            expiresAt={expiresAt}
          />
        )}
      </div>
    </main>
  );
}

/* ─── Pro state ─────────────────────────────────────────────────────────────── */

function ProTierState({
  license,
  planLabel,
  expiresAt,
}: {
  license: { key: string };
  planLabel: string;
  expiresAt: string | null;
}) {
  return (
    <div className="space-y-10">
      {/* Hero license card */}
      <div className="rounded-xl border border-primary/20 bg-card overflow-hidden">
        {/* top bar with brand accent */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

        <div className="p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
                <KeyRound className="w-3.5 h-3.5 text-primary" />
              </div>
              <span className="text-sm font-medium">License key</span>
            </div>
            <Badge
              variant="outline"
              className="text-primary border-primary/30 text-xs"
            >
              Active
            </Badge>
          </div>

          {/* Key display — the hero */}
          <div className="rounded-lg border border-border bg-muted/30 px-4 py-3.5 flex items-center justify-between gap-3">
            <code className="font-mono text-sm tracking-wide truncate text-foreground">
              {license.key}
            </code>
            <CopyCommandButton command={license.key} variant="icon" />
          </div>

          {/* Meta row */}
          <div className="flex items-center gap-3 pt-1">
            <div className="flex-1 rounded-lg border border-border bg-muted/20 px-4 py-2.5">
              <p className="text-[11px] text-muted-foreground mb-0.5 uppercase tracking-wider">
                Plan
              </p>
              <p className="text-sm font-medium">{planLabel}</p>
            </div>
            {expiresAt && (
              <div className="flex-1 rounded-lg border border-border bg-muted/20 px-4 py-2.5">
                <p className="text-[11px] text-muted-foreground mb-0.5 uppercase tracking-wider">
                  Renews / Expires
                </p>
                <p className="text-sm font-medium">{expiresAt}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* How to use — stepper, not a card */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-1">
          How to use your key
        </p>

        <div className="relative space-y-0">
          {/* connecting line */}
          <div className="absolute left-[15px] top-8 bottom-8 w-px bg-primary/20" />

          {/* Step 1 */}
          <div className="relative flex gap-4 pb-6">
            <div className="relative z-10 w-8 h-8 rounded-full border border-primary/40 bg-primary/8 flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-xs font-mono font-semibold text-primary">
                1
              </span>
            </div>
            <div className="flex-1 pt-1 space-y-2.5">
              <p className="text-sm text-muted-foreground">
                Add your key to your project&apos;s{" "}
                <code className="font-mono text-xs bg-muted border border-border px-1.5 py-0.5 rounded text-foreground">
                  .env
                </code>{" "}
                file:
              </p>
              {/* Step 1 code block */}
              <div className="rounded-lg overflow-hidden border border-primary/25 border-l-[3px] border-l-primary/60 shadow-[0_0_0_1px_hsl(var(--primary)/0.08)]">
                <CopyCommandButton
                  command={`FEATURE101_KEY=${license.key}`}
                  variant="inline"
                  className="dark:bg-black/25 bg-muted/60 border-0 rounded-none h-10"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                The variable must be named{" "}
                <code className="font-mono text-xs bg-muted border border-border px-1.5 py-0.5 rounded text-foreground">
                  FEATURE101_KEY
                </code>{" "}
                — the CLI reads exactly this name.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative flex gap-4">
            <div className="relative z-10 w-8 h-8 rounded-full border border-primary/40 bg-primary/8 flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-xs font-mono font-semibold text-primary">
                2
              </span>
            </div>
            <div className="flex-1 pt-1 space-y-2.5">
              <p className="text-sm text-muted-foreground">
                Run the CLI — your key is picked up automatically:
              </p>
              <div className="rounded-lg overflow-hidden border border-border/50">
                <CopyCommandButton
                  command="npx feature101@latest add <feature>"
                  variant="inline"
                  className="dark:bg-black/25 bg-muted/60 border-0 rounded-none h-10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Free state ────────────────────────────────────────────────────────────── */

function FreeTierState() {
  return (
    <div className="space-y-6">
      {/* blurred mock of what they're missing */}
      <div className="relative rounded-xl border border-border bg-card overflow-hidden select-none">
        {/* blurred content */}
        <div className="p-6 space-y-5 blur-sm pointer-events-none opacity-60">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-muted border border-border" />
              <div className="w-24 h-4 rounded bg-muted" />
            </div>
            <div className="w-14 h-5 rounded-full bg-muted" />
          </div>
          <div className="rounded-lg border border-border bg-muted/30 px-4 py-3.5 flex items-center justify-between gap-3">
            <code className="font-mono text-sm text-foreground/60 tracking-wide">
              f101_sI_••••••••••••••••••••••••••
            </code>
            <div className="w-16 h-8 rounded-md bg-muted shrink-0" />
          </div>
          <div className="flex gap-3">
            <div className="flex-1 rounded-lg border border-border bg-muted/20 px-4 py-2.5">
              <div className="w-8 h-2.5 rounded bg-muted mb-1.5" />
              <div className="w-16 h-4 rounded bg-muted" />
            </div>
            <div className="flex-1 rounded-lg border border-border bg-muted/20 px-4 py-2.5">
              <div className="w-12 h-2.5 rounded bg-muted mb-1.5" />
              <div className="w-20 h-4 rounded bg-muted" />
            </div>
          </div>
        </div>

        {/* overlay CTA */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background/60 backdrop-blur-[2px]">
          <div className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center">
            <KeyRound className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="text-center space-y-1">
            <p className="text-sm font-medium">No license yet</p>
            <p className="text-xs text-muted-foreground">
              Unlock premium features with a Pro plan.
            </p>
          </div>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 h-9 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            View plans
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* already purchased nudge */}
      <p className="text-xs text-center text-muted-foreground">
        Already purchased?{" "}
        <a
          href="mailto:contact@feature101.dev"
          className="text-foreground underline underline-offset-2 hover:text-primary transition-colors"
        >
          Contact support
        </a>{" "}
        and we&apos;ll sort it out.
      </p>
    </div>
  );
}
