import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocsLayout } from "@/components/docs-layout";
import { getFeature, getAllFeatureSlugs } from "@/lib/features";
import { buildFeatureMarkdown } from "@/lib/markdown/feature-markdown";
import { getFeatureBySlug } from "@/lib/registry";

import { PropsTable } from "@/components/props-table";
import { EnvRequirements } from "@/components/env-requirements";
import { FeatureGuides } from "@/components/feature-notes";
import { getProStatusAction } from "@/lib/pro.actions";
import { FeatureHeader } from "@/components/feature-page/feature-header";
import { FeaturePreviewSection } from "@/components/feature-page/feature-preview-section";
import { FeatureInstallSection } from "@/components/feature-page/feature-install-section";
import { FeatureCodeSection } from "@/components/feature-page/feature-code-section";
import { getImportUsageLines } from "@/lib/features-page-helpers";

interface FeaturePageProps {
  params: Promise<{
    slug: string;
  }>;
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

  const markdown = buildFeatureMarkdown(slug, isEntitled) ?? "";

  const { importLine, usageLines } = getImportUsageLines(config);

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
          locked={feature.locked}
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
