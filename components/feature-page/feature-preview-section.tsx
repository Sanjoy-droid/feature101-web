import Link from "next/link";
import { ExternalLink, MonitorSmartphone } from "lucide-react";
import { hasDemoComponent, hasLivePreview } from "@/lib/demo-registry";
import { DemoRenderer } from "@/lib/demo-renderer";
import { FeaturePreviewImage } from "@/components/feature-preview-image";
import { SectionLabel } from "@/components/section-label";
import type { Feature } from "@/lib/types";

interface FeaturePreviewSectionProps {
  slug: string;
  feature: Feature;
}

export function FeaturePreviewSection({
  slug,
  feature,
}: FeaturePreviewSectionProps) {
  if (!hasDemoComponent(slug) && !hasLivePreview(slug)) return null;

  return (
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
  );
}
