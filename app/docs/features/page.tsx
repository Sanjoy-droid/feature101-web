import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DocsLayout } from "@/components/docs-layout";
import { featureRegistry } from "@/lib/registry";
import { categoryLabels, Category } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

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
                  <Link
                    key={feature.slug}
                    href={`/docs/features/${feature.slug}`}
                    className="card-hover group relative rounded-xl border bg-card p-6 transition-colors hover:border-emerald/30"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold tracking-tight group-hover:text-emerald transition-colors">
                          {feature.name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/50 transition-all group-hover:translate-x-1 group-hover:text-emerald" />
                    </div>
                    <div className="mt-4">
                      <Badge variant="outline" className="border-border/50 text-xs text-muted-foreground">
                        {categoryLabels[category as Category] || category}
                      </Badge>
                    </div>
                  </Link>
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
