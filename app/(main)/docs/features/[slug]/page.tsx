import Link from "next/link";
import { notFound } from "next/navigation";
import { DocsLayout } from "@/components/docs-layout";

import { FeatureContent } from "@/components/feature-content";
import { getFeature, getAllFeatureSlugs } from "@/lib/features";
import { Badge } from "@/components/ui/badge";
import { categoryLabels, Category } from "@/lib/types";
import { CodeBlock } from "@/components/code-block";
import { hasDemoComponent, hasLivePreview } from "@/lib/demo-registry";
import { DemoRenderer } from "@/lib/demo-renderer";
import { getFeatureBySlug, featureRegistry } from "@/lib/registry";
import {
  Package,
  FileCode,
  ArrowRight,
  Layers,
  ExternalLink,
  Component,
  Blocks,
} from "lucide-react";
import { PropsTable } from "@/components/props-table";
import { PackageManagerCommand } from "@/components/package-manager";
import { EnvRequirements } from "@/components/env-requirements";
import { renderDescriptionWithLinks } from "@/lib/render/description";
import Image from "next/image";
import { FeatureNotes } from "@/components/feature-notes";

interface FeaturePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllFeatureSlugs();
  return slugs.map((slug) => ({ slug }));
}

function getRelatedFeatures(slug: string, category: string) {
  return featureRegistry
    .filter((f) => f.category === category && f.slug !== slug)
    .slice(0, 3);
}

export default async function FeaturePage({ params }: FeaturePageProps) {
  const { slug } = await params;
  const feature = getFeature(slug);
  const config = getFeatureBySlug(slug);

  if (!feature) {
    notFound();
  }

  const importLine = config?.postInstall
    ?.find((s) => s.startsWith("Import:"))
    ?.replace("Import: ", "");

  const usageLines = config?.postInstall
    ?.filter((s) => s.startsWith("Usage:"))
    .map((s) => s.replace("Usage: ", ""));

  const allDeps = [
    ...(config?.dependencies || []),
    ...(config?.devDependencies || []),
  ];

  const relatedFeatures = getRelatedFeatures(slug, feature.category as string);

  // Determine if this feature uses shadcn/ui
  const hasShadcn =
    config?.shadcnComponents && config.shadcnComponents.length > 0;

  return (
    <DocsLayout>
      <div className="space-y-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link
            href="/docs/getting-started"
            className="transition-colors hover:text-foreground"
          >
            Docs
          </Link>
          <span className="text-muted-foreground/40">/</span>
          <Link
            href="/docs/features"
            className="transition-colors hover:text-foreground"
          >
            Features
          </Link>
          <span className="text-muted-foreground/40">/</span>
          <span className="font-medium text-foreground">{feature.name}</span>
        </nav>

        {/* Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="scroll-m-20 text-3xl font-bold tracking-tight">
              {feature.name}
            </h1>
            {/* <Badge */}
            {/*   variant="outline" */}
            {/*   className="border-brand/30 bg-brand/5 text-xs font-medium text-brand" */}
            {/* > */}
            {/*   {categoryLabels[feature.category as Category] || feature.category} */}
            {/* </Badge> */}
            {/* {config?.isNew && ( */}
            {/*   <Badge className="bg-brand/10 text-xs font-bold text-brand hover:bg-brand/10"> */}
            {/*     New */}
            {/*   </Badge> */}
            {/* )} */}
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {renderDescriptionWithLinks(
              feature.description,
              feature.descriptionLinks,
            )}
          </p>

          {/* Meta */}
          <div className="flex flex-col gap-3 pt-1">
            {/* npm deps */}
            {allDeps.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <Package className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50" />
                {allDeps.map((dep) => (
                  <span
                    key={dep}
                    className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {dep}
                  </span>
                ))}
              </div>
            )}

            {/* shadcn/ui — prominent when present */}
            {hasShadcn && (
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/50">
                  <Blocks className="h-3 w-3" />
                  shadcn/ui
                </span>

                <div className="flex flex-wrap items-center gap-1.5">
                  {config!.shadcnComponents!.map((comp) => (
                    <span
                      key={comp}
                      className="rounded-md border border-brand/20 bg-brand/[0.07] px-2 py-0.5 font-mono text-[11px] font-medium text-brand shadow-[0_0_0_1px_rgba(0,0,0,0)] transition-colors hover:border-brand/40 hover:bg-brand/[0.12]"
                    >
                      {comp}
                    </span>
                  ))}
                </div>

                <span className="mx-0.5 h-3 w-px bg-border" />

                <span className="text-sm text-muted-foreground/50">
                  auto-installed by CLI
                </span>
              </div>
            )}

            {/* File count */}
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground/50">
              <FileCode className="h-3.5 w-3.5" />
              <span>
                {feature.files.length} file
                {feature.files.length !== 1 ? "s" : ""} generated
              </span>
            </div>
          </div>
        </div>

        {/* Demo / Preview */}
        {hasDemoComponent(slug) ? (
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Preview
            </h2>
            <div className="flex min-h-96 items-center justify-center rounded-xl border border-brand/10 bg-card/95 py-14">
              <DemoRenderer slug={slug} />
            </div>
          </div>
        ) : hasLivePreview(slug) ? (
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Preview
            </h2>
            {feature.previewImage ? (
              <Link
                href={`/preview/${slug}`}
                className="group relative block overflow-hidden rounded-xl border border-brand/10 bg-card/95"
              >
                <Image
                  src={feature.previewImage}
                  alt={`${feature.name} preview`}
                  width={1200}
                  height={675}
                  className="w-full object-cover"
                  loading="eager"
                  priority
                />
                <div className="absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90">
                    Live Preview
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ) : (
              <Link
                href={`/preview/${slug}`}
                className="flex min-h-40 flex-col items-center justify-center gap-4 rounded-xl border border-brand/10 bg-card/95"
              >
                <p className="text-sm text-muted-foreground">
                  This feature includes an interactive live preview.
                </p>
                <span className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90">
                  Live Preview
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </Link>
            )}
          </div>
        ) : null}

        {feature.envVars?.length && (
          <EnvRequirements envVars={feature.envVars} />
        )}
        {/* Install via CLI */}
        <div className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Install via CLI
          </h2>
          <PackageManagerCommand slug={feature.slug} />
        </div>

        {/* Import */}
        {importLine && (
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Import
            </h2>
            <CodeBlock code={importLine} language="ts" />
          </div>
        )}

        {/* Usage */}
        {usageLines && usageLines.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Usage
            </h2>
            {usageLines.map((line, i) => (
              <CodeBlock key={i} code={line} language="tsx" />
            ))}
          </div>
        )}

        {/* FeatureNotes */}
        {config?.notes && config.notes.length > 0 && (
          <FeatureNotes notes={config.notes} />
        )}

        {/* Props Table */}
        {config?.props && config.props.length > 0 && (
          <PropsTable props={config.props} />
        )}

        {/* Code & README — with layer legend */}
        {feature.files.length > 0 ? (
          <div className="space-y-4">
            {/* Layer legend */}
            <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border/40 bg-muted/20 p-3.5 text-sm">
              <span className="flex items-center gap-1.5 font-medium text-muted-foreground/60">
                <Layers className="h-3.5 w-3.5" />
                File layers:
              </span>
              {(
                [
                  { label: "ui component", tag: "client" },
                  { label: "hook / store", tag: "zustand" },
                  { label: "server action", tag: "server" },
                  { label: "prisma model", tag: "prisma" },
                ] as { label: string; tag: string }[]
              ).map((l) => (
                <span
                  key={l.label}
                  className="flex items-center gap-1.5 text-muted-foreground/70"
                >
                  <span className={`fp-tag tag-${l.tag}`}>{l.tag}</span>
                  {l.label}
                </span>
              ))}
            </div>

            <FeatureContent feature={feature} premium={feature?.premium} />
          </div>
        ) : (
          <div className="rounded-xl border border-dashed p-8 text-center">
            <p className="text-muted-foreground">
              No code files available yet. Check back soon!
            </p>
          </div>
        )}

        {/* Related Features */}
        {relatedFeatures.length > 0 && (
          <div className="border-t border-border/50 pt-8">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Pairs well with
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {relatedFeatures.map((rf) => (
                <Link
                  key={rf.slug}
                  href={`/docs/features/${rf.slug}`}
                  className="group rounded-xl border bg-card p-4 transition-colors hover:border-brand/30"
                >
                  <h3 className="text-sm font-semibold tracking-tight transition-colors group-hover:text-brand">
                    {rf.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {rf.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Bottom nav */}
        <div className="flex items-center justify-between border-t border-border/50 pt-6">
          <Link
            href="/docs/features"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowRight className="h-3.5 w-3.5 rotate-180" />
            All Features
          </Link>
          {relatedFeatures[0] && (
            <Link
              href={`/docs/features/${relatedFeatures[0].slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {relatedFeatures[0].name}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </DocsLayout>
  );
}
