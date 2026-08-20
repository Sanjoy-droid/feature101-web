"use client";
import { useEffect, useState } from "react";
import { FeatureCodeSection } from "@/components/feature-page/feature-code-section";
import { CodeSectionSkeleton } from "@/components/feature-page/gated-skeletons";
import type { Feature, FeatureConfig } from "@/lib/types";

interface GatedCodeSectionProps {
  slug: string;
  config: FeatureConfig | null | undefined;
  locked: boolean | null; // passed down from GatedSections now
}

export function GatedCodeSection({
  slug,
  config,
  locked,
}: GatedCodeSectionProps) {
  const [feature, setFeature] = useState<Feature | null>(null);

  // DELETE the old useEffect that fetched /api/pro-status here.

  useEffect(() => {
    if (locked !== false) return;
    let cancelled = false;
    fetch(`/api/features/${slug}/content`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => !cancelled && setFeature(d))
      .catch(() => !cancelled && setFeature(null));
    return () => {
      cancelled = true;
    };
  }, [slug, locked]);

  if (locked === null || !config) return <CodeSectionSkeleton />;

  if (locked === true) {
    return (
      <FeatureCodeSection feature={{ ...config, files: [], locked: true }} />
    );
  }

  if (!feature) return <CodeSectionSkeleton />;

  return <FeatureCodeSection feature={feature} />;
}
