"use client";
import { useEffect, useState } from "react";
import { FeatureCodeSection } from "@/components/feature-page/feature-code-section";
import { CodeSectionSkeleton } from "@/components/feature-page/gated-skeletons";
import type { Feature } from "@/lib/types";

export function GatedCodeSection({ slug }: { slug: string }) {
  const [feature, setFeature] = useState<Feature | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/features/${slug}/content`)
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load");
        return r.json();
      })
      .then((d) => {
        if (!cancelled) setFeature(d);
      })
      .catch(() => {
        if (!cancelled) setFeature(null); // stays on skeleton, won't crash
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (!feature) return <CodeSectionSkeleton />;

  return <FeatureCodeSection feature={feature} />;
}
