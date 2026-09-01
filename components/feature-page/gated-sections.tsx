"use client";
import { useEffect, useState } from "react";
import { FeatureInstallSection } from "@/components/feature-page/feature-install-section";
import { GatedCodeSection } from "@/components/feature-page/gated-code-section";
import { InstallSectionSkeleton } from "@/components/feature-page/gated-skeletons";
import { FeatureGuides } from "@/components/feature-notes";
import { PropsTable } from "@/components/props-table";
import type { FeatureConfig } from "@/lib/types";

interface GatedSectionsProps {
  slug: string;
  config: FeatureConfig | null | undefined;
  importLine?: string;
  usageLines?: string[];
}

export function GatedSections({
  slug,
  config,
  importLine,
  usageLines,
}: GatedSectionsProps) {
  const [locked, setLocked] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/pro-status?slug=${slug}`)
      .then((r) => r.json())
      .then((d) => !cancelled && setLocked(d.locked));
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return (
    <>
      {locked === null ? (
        <InstallSectionSkeleton />
      ) : (
        <FeatureInstallSection
          slug={slug}
          importLine={importLine}
          usageLines={usageLines}
          premium={config?.premium ?? false}
        />
      )}

      {config?.notes && config.notes.length > 0 && (
        <FeatureGuides notes={config.notes} />
      )}
      {config?.props && config.props.length > 0 && (
        <PropsTable props={config.props} />
      )}

      <GatedCodeSection slug={slug} config={config} locked={locked} />
    </>
  );
}
