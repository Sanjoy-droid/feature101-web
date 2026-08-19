import { Workflow } from "lucide-react";
import { FeatureContent } from "@/components/feature-content";
import { DataFlow } from "@/components/data-flow";
import { SectionLabel } from "@/components/section-label";
import { getActiveLayerDefs } from "@/lib/features-page-helpers";
import type { Feature } from "@/lib/types";

interface FeatureCodeSectionProps {
  feature: Feature;
}

export function FeatureCodeSection({ feature }: FeatureCodeSectionProps) {
  const activeLayerDefs = getActiveLayerDefs(feature.files);

  return (
    <>
      {/* Data Flow */}
      {activeLayerDefs.length > 0 && (
        <div className="space-y-3">
          <SectionLabel icon={Workflow}>Data Flow</SectionLabel>
          <DataFlow layers={activeLayerDefs} />
        </div>
      )}

      {/* Code */}
      {feature.locked ? (
        <FeatureContent feature={feature} premium />
      ) : feature.files.length > 0 ? (
        <FeatureContent feature={feature} premium={feature.locked} />
      ) : (
        <div className="rounded-xl border border-dashed p-8 text-center">
          <p className="text-muted-foreground">
            No code files available yet. Check back soon!
          </p>
        </div>
      )}
    </>
  );
}
