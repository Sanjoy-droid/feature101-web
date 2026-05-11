import Link from "next/link";
import { ArrowRight, FileCode, Package, Clock, Layers } from "lucide-react";
import { DocsLayout } from "@/components/docs-layout";
import { featureRegistry } from "@/lib/registry";
import { categoryLabels, Category } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { CopyCommandButton } from "@/components/copy-command-button";

// Coming soon registry — mirrors homepage roadmap but lives in docs
const comingSoon: { category: string; label: string; slugs: string[] }[] = [
  {
    category: "engagement",
    label: "Social",
    slugs: ["comment", "feed", "notifications", "bookmark"],
  },
  {
    category: "ecommerce",
    label: "Ecommerce",
    slugs: ["cart", "checkout", "order-history", "product-list"],
  },
  {
    category: "booking",
    label: "Booking",
    slugs: ["availability", "date-select", "booking-create", "booking-cancel"],
  },
  {
    category: "productivity",
    label: "Productivity",
    slugs: ["task-create", "task-update", "drag-drop", "assign-user"],
  },
  {
    category: "messaging",
    label: "Messaging",
    slugs: ["send-message", "message-list", "mark-read", "typing-indicator"],
  },
  {
    category: "universal",
    label: "Universal",
    slugs: ["search", "upload", "pagination", "sort"],
  },
];

export default function FeaturesPage() {
  // Group live features by category
  const featuresByCategory = featureRegistry.reduce(
    (acc, feature) => {
      const category = feature.category;
      if (!acc[category]) acc[category] = [];
      acc[category].push(feature);
      return acc;
    },
    {} as Record<string, typeof featureRegistry>,
  );

  const totalFeatures = featureRegistry.length;
  const totalFiles = featureRegistry.reduce((acc, f) => acc + 9, 0);

  return (
    <DocsLayout>
      <div className="space-y-10">
        {/* Header */}
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="scroll-m-20 text-3xl font-bold tracking-tight">
              Features
            </h1>
            <span className="rounded-full border border-brand/20 bg-brand/10 px-2.5 py-0.5 text-xs font-bold text-brand">
              {totalFeatures} live
            </span>
          </div>
          <p className="mt-2 text-lg text-muted-foreground">
            Browse all available primitives. Each feature is a complete,
            production-ready vertical slice — from UI to database.
          </p>

          {/* Meta stats */}
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground/60">
            <span className="flex items-center gap-1.5">
              <FileCode className="h-3.5 w-3.5" />
              {totalFiles}+ files across all features
            </span>
            <span className="text-border">·</span>
            <span className="flex items-center gap-1.5">
              <Package className="h-3.5 w-3.5" />
              deps auto-installed
            </span>
            <span className="text-border">·</span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              ~30s each
            </span>
          </div>
        </div>

        {/* Live Features */}
        <div className="space-y-10">
          {Object.entries(featuresByCategory).map(([category, features]) => (
            <div key={category} className="space-y-4">
              <div className="flex items-center gap-3">
                <h2 className="scroll-m-20 text-xl font-semibold tracking-tight">
                  {categoryLabels[category as Category] || category}
                </h2>
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                  {features.length} available
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {features.map((feature) => (
                  <div
                    key={feature.slug}
                    className="card-hover group relative flex flex-col overflow-hidden rounded-xl border bg-card transition-colors hover:border-brand/30"
                  >
                    {/* Card link area */}
                    <Link
                      href={`/docs/features/${feature.slug}`}
                      className="block flex-1 p-5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-1.5">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold tracking-tight transition-colors group-hover:text-brand">
                              {feature.name}
                            </h3>
                            {feature.isNew && (
                              <Badge className="bg-brand/10 px-1.5 py-0 text-[10px] font-bold text-brand hover:bg-brand/10">
                                New
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            {feature.description}
                          </p>
                        </div>
                        <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/40 transition-all group-hover:translate-x-1 group-hover:text-brand" />
                      </div>

                      {/* Stats row */}
                      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground/55">
                        <span className="flex items-center gap-1">
                          <FileCode className="h-3 w-3" />9 files
                        </span>
                        {(feature as { shadcnComponents?: string[] })
                          .shadcnComponents &&
                          (feature as { shadcnComponents?: string[] })
                            .shadcnComponents!.length > 0 && (
                            <>
                              <span>·</span>
                              <span className="font-medium text-brand/60">
                                shadcn/ui
                              </span>
                            </>
                          )}
                        <span>·</span>
                        <Badge
                          variant="outline"
                          className="border-border/40 px-1.5 py-0 text-[10px] font-normal text-muted-foreground/55"
                        >
                          {categoryLabels[category as Category] || category}
                        </Badge>
                      </div>
                    </Link>

                    {/* Command row */}
                    <div className="border-t border-border/40 px-5 py-3">
                      <CopyCommandButton
                        command={`npx feature101@latest add ${feature.slug}`}
                        variant="inline"
                        className="w-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Coming Soon */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-border/40" />
            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground/50">
              <Clock className="h-3.5 w-3.5" />
              Coming Soon
            </span>
            <div className="h-px flex-1 bg-border/40" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {comingSoon.map(({ category, label, slugs }) => (
              <div
                key={category}
                className="category-card-disabled rounded-xl border border-border/40 bg-card/40 p-5"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Layers className="h-3.5 w-3.5 text-muted-foreground/50" />
                    <h3 className="text-sm font-semibold text-muted-foreground">
                      {label}
                    </h3>
                  </div>
                  <span className="coming-soon-badge rounded-full border border-border/50 bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                    soon
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {slugs.map((slug) => (
                    <span
                      key={slug}
                      className="rounded-md border border-border/40 bg-muted/40 px-2 py-0.5 font-mono text-[11px] text-muted-foreground/60"
                    >
                      {slug}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Request CTA */}
        <div className="rounded-xl border border-border/50 bg-muted/20 p-6 text-center">
          <h3 className="text-sm font-semibold">
            Don&apos;t see what you need?
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            The registry is actively growing. Check back soon or view on npm.
          </p>
          <a
            href="https://www.npmjs.com/package/feature101"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand/80"
          >
            View on npm <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </DocsLayout>
  );
}
