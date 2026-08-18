import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocsLayout } from "@/components/docs-layout";
import { FeatureContent } from "@/components/feature-content";
import { getFeature, getAllFeatureSlugs } from "@/lib/features";
import { buildFeatureMarkdown } from "@/lib/markdown/feature-markdown";
import { getFeatureBySlug } from "@/lib/registry";
import {
  MonitorSmartphone,
  Boxes,
  ServerCog,
  Database,
  Workflow,
} from "lucide-react";

import { PropsTable } from "@/components/props-table";
import { EnvRequirements } from "@/components/env-requirements";
import { FeatureGuides } from "@/components/feature-notes";
import { SectionLabel } from "@/components/section-label";
import { DataFlow } from "@/components/data-flow";
import { getProStatusAction } from "@/lib/pro.actions";
import { FeatureHeader } from "@/components/feature-page/feature-header";
import { FeaturePreviewSection } from "@/components/feature-page/feature-preview-section";
import { FeatureInstallSection } from "@/components/feature-page/feature-install-section";
import { FeatureCodeSection } from "@/components/feature-page/feature-code-section";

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

  return (
    <DocsLayout>
      <div className="space-y-10">
        <FeatureHeader feature={feature} config={config} markdown={markdown} />

        <FeaturePreviewSection slug={slug} feature={feature} />

        {feature.envVars && feature.envVars.length > 0 && (
          <EnvRequirements envVars={feature.envVars} />
        )}

        <FeatureInstallSection
          slug={feature.slug}
          importLine={importLine}
          usageLines={usageLines}
        />

        {/* FeatureNotes */}
        {config?.notes && config.notes.length > 0 && (
          <FeatureGuides notes={config.notes} />
        )}

        {/* Props Table */}
        {config?.props && config.props.length > 0 && (
          <PropsTable props={config.props} />
        )}

        <FeatureCodeSection feature={feature} />
      </div>
    </DocsLayout>
  );
}
