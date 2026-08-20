"use client";
import { useEffect, useState } from "react";
import { FeatureInstallSection } from "@/components/feature-page/feature-install-section";
import { InstallSectionSkeleton } from "@/components/feature-page/gated-skeletons";

interface GatedInstallSectionProps {
  slug: string;
  importLine?: string;
  usageLines?: string[];
}

export function GatedInstallSection({
  slug,
  importLine,
  usageLines,
}: GatedInstallSectionProps) {
  const [locked, setLocked] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/pro-status?slug=${slug}`)
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled) setLocked(d.locked);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (locked === null) return <InstallSectionSkeleton />;

  return (
    <FeatureInstallSection
      slug={slug}
      locked={locked}
      importLine={importLine}
      usageLines={usageLines}
    />
  );
}
