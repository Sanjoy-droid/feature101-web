import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileCode, Package, Clock, Crown } from "lucide-react";
import { DocsLayout } from "@/components/docs-layout";
import { featureRegistry } from "@/lib/registry";
import { getFeature } from "@/lib/features";
import { Badge } from "@/components/ui/badge";
import { CopyCommandButton } from "@/components/copy-command-button";
import { OpenInAiMenu } from "@/components/open-in-ai-menu";
import { buildFeaturesIndexMarkdown } from "@/lib/markdown/features-index-markdown";
import { Heading } from "@/components/heading";

export const metadata: Metadata = {
  title: "Features - feature101",
  description:
    "Browse all available full-stack primitives. Each feature is a complete, production-ready vertical slice — from UI to database.",
};

function FeatureCard({
  feature,
}: {
  feature: ReturnType<typeof getFeaturesWithFileCount>[number];
}) {
  return (
    <div
      key={feature.slug}
      className="card-hover group relative flex flex-col overflow-hidden rounded-xl border bg-card transition-colors hover:border-brand/30"
    >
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
              {feature.premium && (
                <Crown
                  className="h-3.5 w-3.5 text-premium shrink-0"
                  fill="currentColor"
                  strokeWidth={1.5}
                />
              )}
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

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground/55">
          <span className="flex items-center gap-1">
            <FileCode className="h-3 w-3" />
            {feature.fileCount} file
            {feature.fileCount !== 1 ? "s" : ""}
          </span>
          {feature.descriptionLinks &&
            Object.keys(feature.descriptionLinks).length > 0 && (
              <>
                <span>·</span>
                <span className="font-medium text-brand/60">
                  {Object.keys(feature.descriptionLinks)[0]}
                </span>
              </>
            )}
        </div>
      </Link>

      <div className="border-t border-border/40 px-5 py-3">
        <CopyCommandButton
          command={`npx feature101@latest add ${feature.slug}`}
          variant="inline"
          className="w-full"
        />
      </div>
    </div>
  );
}

function getFeaturesWithFileCount() {
  const visibleFeatures = featureRegistry.filter((f) => f.category !== "core");
  return visibleFeatures.map((feature) => {
    const full = getFeature(feature.slug, false);
    return {
      ...feature,
      fileCount: full?.files.length ?? 0,
    };
  });
}

export default function FeaturesPage() {
  const markdown = buildFeaturesIndexMarkdown();

  const featuresWithFileCount = getFeaturesWithFileCount();
  const totalFeatures = featuresWithFileCount.length;
  const totalFiles = featuresWithFileCount.reduce(
    (acc, f) => acc + f.fileCount,
    0,
  );

  const newFeatures = featuresWithFileCount.filter((f) => f.isNew);
  const hasNewSection = newFeatures.length > 0;

  return (
    <DocsLayout>
      <div className="space-y-10">
        {/* Header */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <h1 className="scroll-m-20 text-2xl sm:text-3xl font-bold tracking-tight truncate">
                Features
              </h1>
              <span className="shrink-0 rounded-full border border-brand/20 bg-brand/10 px-2 py-0.5 text-[10px] sm:text-xs font-bold text-brand">
                {totalFeatures} live
              </span>
            </div>
            <OpenInAiMenu pagePath="/docs/features" markdown={markdown} />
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

        {/* New */}
        {hasNewSection && (
          <div className="space-y-4">
            <Heading id="new" className="border-b border-brand/15 pb-2">
              New
            </Heading>
            <div className="grid gap-4 sm:grid-cols-2">
              {newFeatures.map((feature) => (
                <FeatureCard key={feature.slug} feature={feature} />
              ))}
            </div>
          </div>
        )}

        {/* All Features */}
        <div className="space-y-4">
          <Heading id="all-features" className="border-b border-brand/15 pb-2">
            All Features
          </Heading>
          <div className="grid gap-4 sm:grid-cols-2">
            {featuresWithFileCount.map((feature) => (
              <FeatureCard key={feature.slug} feature={feature} />
            ))}
          </div>
        </div>
      </div>
    </DocsLayout>
  );
}
