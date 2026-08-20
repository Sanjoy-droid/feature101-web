import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DocsLayout } from "@/components/docs-layout";
import { getFeature, getAllFeatureSlugs } from "@/lib/features";
import { buildFeatureMarkdown } from "@/lib/markdown/feature-markdown";
import { getFeatureBySlug } from "@/lib/registry";
import { EnvRequirements } from "@/components/env-requirements";
import { FeatureHeader } from "@/components/feature-page/feature-header";
import { FeaturePreviewSection } from "@/components/feature-page/feature-preview-section";
import { getImportUsageLines } from "@/lib/features-page-helpers";
import { InstallSectionSkeleton } from "@/components/feature-page/gated-skeletons";
import { GatedSections } from "@/components/feature-page/gated-sections";

interface FeaturePageProps {
  params: Promise<{ slug: string }>;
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
  // Static shell: always renders as if not entitled — no cookie read here,
  // so this stays statically servable / cacheable.
  const feature = getFeature(slug, false);
  const config = getFeatureBySlug(slug);
  if (!feature) {
    notFound();
  }
  const markdown = buildFeatureMarkdown(slug, false) ?? "";
  const { importLine, usageLines } = getImportUsageLines(config);

  return (
    <DocsLayout>
      <div className="space-y-10">
        <FeatureHeader feature={feature} config={config} markdown={markdown} />
        <FeaturePreviewSection slug={slug} feature={feature} />
        {feature.envVars && feature.envVars.length > 0 && (
          <EnvRequirements envVars={feature.envVars} />
        )}
        <Suspense fallback={<InstallSectionSkeleton />}>
          <GatedSections
            slug={slug}
            config={config}
            importLine={importLine}
            usageLines={usageLines}
          />
        </Suspense>
      </div>
    </DocsLayout>
  );
}
