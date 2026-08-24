import { featureRegistry } from "@/lib/registry";
import { getFeature } from "@/lib/features";

export function buildFeaturesIndexMarkdown(): string {
  const visibleFeatures = featureRegistry.filter((f) => f.category !== "core");
  const lines: string[] = [];

  lines.push("# Features", "");
  lines.push(
    "Browse all available primitives. Each feature is a complete, production-ready vertical slice — from UI to database.",
    "",
  );

  visibleFeatures.forEach((feature) => {
    const full = getFeature(feature.slug, false);
    const fileCount = full?.files.length ?? 0;
    lines.push(`## ${feature.name}${feature.isNew ? " (New)" : ""}`, "");
    lines.push(feature.description, "");
    lines.push(`- Slug: \`${feature.slug}\``);
    lines.push(`- Files: ${fileCount}`);
    lines.push(`- Install: \`npx feature101@latest add ${feature.slug}\``);
    lines.push(`- Docs: /docs/features/${feature.slug}`, "");
  });

  return lines.join("\n");
}
