import { Code2, Download } from "lucide-react";
import { CodeBlock } from "@/components/code-block";
import { PackageManagerCommand } from "@/components/package-manager";
import { SectionLabel } from "@/components/section-label";

interface FeatureInstallSectionProps {
  slug: string;
  premium: boolean;
  importLine?: string;
  usageLines?: string[];
}

export function FeatureInstallSection({
  slug,
  premium,
  importLine,
  usageLines,
}: FeatureInstallSectionProps) {
  return (
    <>
      {/* Install via CLI */}
      <div className="space-y-3">
        <SectionLabel icon={Download}>Install via CLI</SectionLabel>
        <PackageManagerCommand slug={slug} premium={premium} />
      </div>

      {/* Usage */}
      {usageLines && usageLines.length > 0 && importLine && (
        <div className="space-y-3">
          <SectionLabel icon={Code2}>Usage</SectionLabel>
          <CodeBlock code={importLine} language="ts" />
          {usageLines.map((line, i) => (
            <CodeBlock key={i} code={line} language="tsx" />
          ))}
        </div>
      )}
    </>
  );
}
