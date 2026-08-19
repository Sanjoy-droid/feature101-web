import { getFeature } from "@/lib/features";
import { getFeatureBySlug } from "@/lib/registry";
import type { FeatureFile } from "@/lib/types";

function fenceLangForPath(path: string): string {
  if (path.endsWith(".prisma")) return "prisma";
  if (path.endsWith(".tsx") || path.endsWith(".jsx")) return "tsx";
  if (path.endsWith(".ts")) return "ts";
  if (path.endsWith(".md")) return "md";
  if (path.endsWith(".json")) return "json";
  return "";
}

export function buildFeatureMarkdown(
  slug: string,
  isEntitled: boolean = false,
): string | null {
  const feature = getFeature(slug, isEntitled);
  const config = getFeatureBySlug(slug);
  if (!feature) return null;

  const lines: string[] = [];
  lines.push(`# ${feature.name}`, "", feature.description, "");

  const allDeps = [
    ...(config?.dependencies || []),
    ...(config?.devDependencies || []),
  ];
  if (allDeps.length > 0) {
    lines.push("## Dependencies", "");
    allDeps.forEach((dep) => lines.push(`- \`${dep}\``));
    lines.push("");
  }

  if (config?.shadcnComponents && config.shadcnComponents.length > 0) {
    lines.push("## shadcn/ui components (auto-installed by CLI)", "");
    config.shadcnComponents.forEach((c) => lines.push(`- \`${c}\``));
    lines.push("");
  }

  if (feature.locked) {
    lines.push(
      "## Install",
      "",
      "_(Pro feature — install command available after upgrading. See /pricing)_",
      "",
    );
  } else {
    lines.push(
      "## Install",
      "",
      "```bash",
      `npx feature101@latest add ${feature.slug}`,
      "```",
      "",
    );
  }

  const importLine = config?.postInstall
    ?.find((s) => s.startsWith("Import:"))
    ?.replace("Import: ", "");

  if (importLine) {
    lines.push("## Import", "", "```ts", importLine, "```", "");
  }

  const usageLines = config?.postInstall
    ?.filter((s) => s.startsWith("Usage:"))
    .map((s) => s.replace("Usage: ", ""));

  if (usageLines && usageLines.length > 0) {
    lines.push("## Usage", "");
    usageLines.forEach((u) => {
      lines.push("```tsx", u, "```", "");
    });
  }

  if (config?.notes && config.notes.length > 0) {
    lines.push("## Post-install guides", "");
    config.notes.forEach((note, i) => {
      lines.push(`${i + 1}. ${note}`);
    });
    lines.push("");
  }

  if (config?.props && config.props.length > 0) {
    lines.push(
      "## Props",
      "",
      "| Prop | Type | Required | Description |",
      "|------|------|----------|-------------|",
    );
    config.props.forEach((p) => {
      lines.push(
        `| \`${p.name}\` | \`${p.type}\` | ${p.required ? "Yes" : "No"} | ${p.description} |`,
      );
    });
    lines.push("");
  }

  if (feature.files && feature.files.length > 0) {
    lines.push("## Files", "");
    feature.files.forEach((file: FeatureFile) => {
      const cleanPath = file.path.replace(/\.txt$/, "");
      lines.push(`### \`${cleanPath}\``, "");
      if (file.encoding === "base64") {
        lines.push("_(binary file, omitted)_", "");
        return;
      }
      lines.push(`\`\`\`${fenceLangForPath(cleanPath)}`);
      lines.push(file.content ?? "");
      lines.push("```", "");
    });
  }
  return lines.join("\n");
}
