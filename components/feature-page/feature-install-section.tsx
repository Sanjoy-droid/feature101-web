import { PackagePlus, Code2, Download } from "lucide-react";
import { CodeBlock } from "@/components/code-block";
import { PackageManagerCommand } from "@/components/package-manager";
import { SectionLabel } from "@/components/section-label";

interface FeatureInstallSectionProps {
  slug: string;
  locked: boolean;
  importLine?: string;
  usageLines?: string[];
}
export function FeatureInstallSection({
  slug,
  locked,
  importLine,
  usageLines,
}: FeatureInstallSectionProps) {
  return (
    <>
      {/* Install via CLI */}
      <div className="space-y-3">
        <SectionLabel icon={Download}>Install via CLI</SectionLabel>
        <PackageManagerCommand slug={slug} locked={locked} />
      </div>

      {/* Import */}
      {importLine && (
        <div className="space-y-3">
          <SectionLabel icon={PackagePlus}>Import</SectionLabel>
          <CodeBlock code={importLine} language="ts" />
        </div>
      )}

      {/* Usage */}
      {usageLines && usageLines.length > 0 && (
        <div className="space-y-3">
          <SectionLabel icon={Code2}>Usage</SectionLabel>
          {usageLines.map((line, i) => (
            <CodeBlock key={i} code={line} language="tsx" />
          ))}
        </div>
      )}
    </>
  );
}
