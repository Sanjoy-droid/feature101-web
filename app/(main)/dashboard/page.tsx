import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { CopyCommandButton } from "@/components/copy-command-button";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const license = await prisma.licenseKey.findFirst({
    where: {
      email: session.user.email,
      plan: { in: ["pro_yearly", "pro_lifetime"] },
      valid: true,
    },
  });

  const expiresAt = license?.expiresAt
    ? new Date(license.expiresAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  const isExpired = license?.expiresAt
    ? new Date(license.expiresAt) < new Date()
    : false;

  return (
    <main className="relative min-h-[calc(100vh-4rem)] px-4 py-16">
      <div className="dot-grid absolute inset-0 pointer-events-none opacity-50" />
      <div className="hero-glow absolute inset-0 pointer-events-none" />

      <div className="relative z-10 container max-w-2xl mx-auto space-y-6 animate-fade-in-up">
        {/* header */}
        <div>
          <p className="text-sm text-muted-foreground font-mono mb-1">
            {session.user.email}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">
            Your dashboard
          </h1>
        </div>

        {!license ? (
          /* no license state */
          <div className="rounded-xl border border-border bg-card p-8 text-center space-y-3">
            <div className="w-10 h-10 rounded-full bg-destructive/10 border border-destructive/20 flex items-center justify-center mx-auto">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-destructive"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" />
              </svg>
            </div>
            <h2 className="font-semibold">No active subscription found</h2>
            <p className="text-sm text-muted-foreground">
              No active license found for{" "}
              <span className="text-foreground font-medium">
                {session.user.email}
              </span>{" "}
              doesn&apos;t have an active pro yearly plan.
            </p>
            <div className="flex gap-2 justify-center pt-2">
              <Link
                href="/pricing"
                className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
              >
                View plans
              </Link>
              <a
                href="mailto:contact@feature101.dev"
                className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Contact support
              </a>
            </div>
          </div>
        ) : (
          <>
            {/* license key card */}
            <div className="rounded-xl border border-border bg-card p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">License key</span>
                <Badge
                  variant="outline"
                  className={
                    isExpired
                      ? "text-destructive border-destructive/30"
                      : "text-primary border-primary/30"
                  }
                >
                  {isExpired ? "Expired" : "Active"}
                </Badge>
              </div>

              {/* key display */}
              <div className="rounded-lg border border-border bg-muted/40 px-4 py-3 flex items-center justify-between gap-3">
                <code className="font-mono text-sm tracking-wide truncate text-foreground/80">
                  {license.key}
                </code>
                <CopyCommandButton command={license.key} />
              </div>

              {/* meta */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-border bg-muted/30 px-4 py-3">
                  <p className="text-xs text-muted-foreground mb-1">Plan</p>
                  <p className="text-sm font-medium capitalize">
                    {license.plan.replace(/_/g, " ")}
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-muted/30 px-4 py-3">
                  <p className="text-xs text-muted-foreground mb-1">Seats</p>
                  <p className="text-sm font-medium">{license.seats}</p>
                </div>
                {expiresAt && (
                  <div className="rounded-lg border border-border bg-muted/30 px-4 py-3 col-span-2">
                    <p className="text-xs text-muted-foreground mb-1">
                      Renews / Expires
                    </p>
                    <p
                      className={`text-sm font-medium ${isExpired ? "text-destructive" : ""}`}
                    >
                      {expiresAt}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* subscription management */}
            {license.subscriptionId && (
              <div className="rounded-xl border border-border bg-card p-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium">Subscription</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Manage billing, cancel, or update your plan.
                  </p>
                </div>
                <a
                  href={`https://dodopayments.com/customer-portal/${license.subscriptionId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground shrink-0"
                >
                  Manage →
                </a>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
