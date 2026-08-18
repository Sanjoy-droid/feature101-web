import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DocsLayout } from "@/components/docs-layout";
import { OpenInAiMenu } from "@/components/open-in-ai-menu";
import { FeatureContent } from "@/components/feature-content";
import { getFeature, getAllFeatureSlugs } from "@/lib/features";
import { buildFeatureMarkdown } from "@/lib/markdown/feature-markdown";
import { CodeBlock } from "@/components/code-block";
import { hasDemoComponent, hasLivePreview } from "@/lib/demo-registry";
import { DemoRenderer } from "@/lib/demo-renderer";
import { getFeatureBySlug } from "@/lib/registry";
import {
  Package,
  ExternalLink,
  Blocks,
  MonitorSmartphone,
  Boxes,
  ServerCog,
  Database,
  Code2,
  Workflow,
  PackagePlus,
  Download,
} from "lucide-react";

import { PropsTable } from "@/components/props-table";
import { PackageManagerCommand } from "@/components/package-manager";
import { EnvRequirements } from "@/components/env-requirements";
import { renderDescriptionWithLinks } from "@/lib/render/description";
import { FeatureGuides } from "@/components/feature-notes";
import { SectionLabel } from "@/components/section-label";
import { FeaturePreviewImage } from "@/components/feature-preview-image";
import { DataFlow } from "@/components/data-flow";
import { getProStatusAction } from "@/lib/pro.actions";

interface FeaturePageProps {
  params: Promise<{
    slug: string;
  }>;
}

function inferLayerTag(path: string): string | null {
  const clean = path.replace(/\.txt$/, "");
  if (clean.includes("prisma") || clean.endsWith(".prisma")) return "prisma";
  if (clean.includes(".store.")) return "zustand";
  if (clean.includes(".actions.")) return "server";
  if (
    clean.includes(".hooks.") ||
    clean.endsWith(".tsx") ||
    clean.endsWith(".jsx")
  )
    return "client";
  return null;
}

export async function generateMetadata({
  params,
}: FeaturePageProps): Promise<Metadata> {
  const { slug } = await params;
  const config = getFeatureBySlug(slug);
  if (!config) return {};
  return {
    title: `${config.name} - feature101`,
    description: config.description,
    openGraph: {
      title: `${config.name} - feature101`,
      description: config.description,
    },
  };
}

export async function generateStaticParams() {
  const slugs = getAllFeatureSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function FeaturePage({ params }: FeaturePageProps) {
  const { slug } = await params;
  const { plan } = await getProStatusAction();
  const isEntitled = plan !== null;
  const feature = getFeature(slug, isEntitled);
  const config = getFeatureBySlug(slug);

  if (!feature) {
    notFound();
  }

  const markdown = buildFeatureMarkdown(slug) ?? "";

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

  const layerDefs = [
    {
      label: "UI Component",
      tag: "client",
      icon: MonitorSmartphone,
      caption: "What the user clicks and types.",
    },
    {
      label: "Hook / Store",
      tag: "zustand",
      icon: Boxes,
      caption: "Updates the screen instantly, before the server replies.",
    },
    {
      label: "Server Action",
      tag: "server",
      icon: ServerCog,
      caption: "Validates and saves the change securely.",
    },
    {
      label: "Prisma Model",
      tag: "prisma",
      icon: Database,
      caption: "Your data, permanently written to the database.",
    },
  ] as const;

  const presentTags = new Set(
    feature.files.map((f) => inferLayerTag(f.path)).filter(Boolean),
  );
  const activeLayerDefs = layerDefs.filter((l) => presentTags.has(l.tag));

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
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="scroll-m-20 text-3xl font-bold tracking-tight">
              {feature.name}
            </h1>
            <OpenInAiMenu
              pagePath={`/docs/features/${feature.slug}`}
              markdown={markdown}
              markdownHref={`/api/features/${feature.slug}/markdown`}
            />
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

            {/* shadcn/ui */}
            {hasShadcn && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="flex shrink-0 items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/50">
                  <Blocks className="h-3 w-3" />
                  shadcn/ui
                </span>
                {config!.shadcnComponents!.map((comp) => (
                  <span
                    key={comp}
                    className="rounded-md border border-brand/20 bg-brand/[0.07] px-2 py-0.5 font-mono text-[11px] font-medium text-brand transition-colors "
                  >
                    {comp}
                  </span>
                ))}
                <span className="whitespace-nowrap pl-1 text-[11px] text-muted-foreground/50">
                  auto-installed by CLI
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Demo / Preview */}
        {(hasDemoComponent(slug) || hasLivePreview(slug)) && (
          <div className="space-y-3">
            <SectionLabel icon={MonitorSmartphone}>Preview</SectionLabel>
            {hasDemoComponent(slug) ? (
              <div className="flex min-h-96 items-center justify-center rounded-xl border border-border bg-card shadow-sm py-14">
                <DemoRenderer slug={slug} />
              </div>
            ) : feature.previewImage ? (
              <FeaturePreviewImage
                previewImage={feature.previewImage}
                slug={slug}
                featureName={feature.name}
              />
            ) : (
              <Link
                href={`/preview/${slug}`}
                className="flex min-h-40 flex-col items-center justify-center gap-4 rounded-xl border border-border bg-card shadow-sm transition-colors hover:border-brand/40"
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
        )}

        {feature.envVars && feature.envVars.length > 0 && (
          <EnvRequirements envVars={feature.envVars} />
        )}
        {/* Install via CLI */}
        <div className="space-y-3">
          <SectionLabel icon={Download}>Install via CLI</SectionLabel>
          <PackageManagerCommand slug={feature.slug} />
        </div>

        {/* Import */}
        {importLine && (
          <div className="space-y-3">
            <SectionLabel icon={PackagePlus}>Import</SectionLabel>
            <CodeBlock code={importLine} language="ts" />
          </div>
        )}

        {/* Usage */}
        {usageLines && usageLines.length > 0 && (
          <div className="space-y-3">
            <SectionLabel icon={Code2}>Usage</SectionLabel>
            {usageLines.map((line, i) => (
              <CodeBlock key={i} code={line} language="tsx" />
            ))}
          </div>
        )}

        {/* FeatureNotes */}
        {config?.notes && config.notes.length > 0 && (
          <FeatureGuides notes={config.notes} />
        )}

        {/* Props Table */}
        {config?.props && config.props.length > 0 && (
          <PropsTable props={config.props} />
        )}

        {/* Code — with layer legend */}
        {feature.locked ? (
          <FeatureContent feature={feature} premium />
        ) : feature.files.length > 0 ? (
          <div className="space-y-8">
            {activeLayerDefs.length > 0 && (
              <div className="space-y-3">
                <SectionLabel icon={Workflow}>Data Flow</SectionLabel>
                <DataFlow layers={activeLayerDefs} />
              </div>
            )}
            <FeatureContent feature={feature} premium={feature.locked} />
          </div>
        ) : (
          <div className="rounded-xl border border-dashed p-8 text-center">
            <p className="text-muted-foreground">
              No code files available yet. Check back soon!
            </p>
          </div>
        )}
      </div>
    </DocsLayout>
  );
}
