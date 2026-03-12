import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DocsLayout } from "@/components/docs-layout";
import { featureRegistry } from "@/lib/registry";
import { categoryLabels, Category } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { CopyCommandButton } from "@/components/copy-command-button";

export default function FeaturesPage() {
  // Group features by category
  const featuresByCategory = featureRegistry.reduce(
    (acc, feature) => {
      const category = feature.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(feature);
      return acc;
    },
    {} as Record<string, typeof featureRegistry>,
  );

  return (
    <DocsLayout>
      <div className="space-y-8">
        <div>
          <h1 className="scroll-m-20 text-3xl font-bold tracking-tight">
            Features
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Browse all available primitives. Each feature is a complete,
            production-ready solution.
          </p>
        </div>

        <div className="space-y-10">
          {Object.entries(featuresByCategory).map(([category, features]) => (
            <div key={category} className="space-y-4">
              <h2 className="scroll-m-20 text-xl font-semibold tracking-tight">
                {categoryLabels[category as Category] || category}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {features.map((feature) => (
                  <div
                    key={feature.slug}
                    className="card-hover group relative rounded-xl border bg-card p-6 transition-colors hover:border-brand/30"
                  >
                    <Link
                      href={`/docs/features/${feature.slug}`}
                      className="block"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-semibold tracking-tight transition-colors group-hover:text-brand">
                            {feature.name}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                            {feature.description}
                          </p>
                        </div>
                        <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/50 transition-all group-hover:translate-x-1 group-hover:text-brand" />
                      </div>
                    </Link>

                    <div className="mt-4 flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className="border-border/50 text-xs text-muted-foreground"
                      >
                        {categoryLabels[category as Category] || category}
                      </Badge>
                      {feature.isNew && (
                        <Badge className="bg-brand/10 text-xs font-medium text-brand hover:bg-brand/10">
                          New
                        </Badge>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/50 pt-4">
                      <CopyCommandButton
                        command={`npx feature101@latest add ${feature.slug}`}
                        variant="inline"
                        className="flex-1"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {featureRegistry.length === 0 && (
          <div className="rounded-xl border border-dashed p-8 text-center">
            <p className="text-muted-foreground">
              No features available yet. Check back soon!
            </p>
          </div>
        )}
      </div>
    </DocsLayout>
  );
}
