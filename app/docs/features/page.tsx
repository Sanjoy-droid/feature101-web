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
      <div className="space-y-6">
        <div>
          <h1 className="scroll-m-20 text-3xl font-bold tracking-tight">
            Features
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Browse all available primitives. Each feature is a complete,
            production-ready solution.
          </p>
        </div>

        <div className="space-y-8">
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
                    className="group relative rounded-lg border p-6 hover:border-foreground/50"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold">{feature.name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                    </div>
                    <div className="mt-4">
                      <Badge variant="secondary" className="text-xs">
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
          <div className="rounded-lg border border-dashed p-8 text-center">
            <p className="text-muted-foreground">
              No features available yet. Check back soon!
            </p>
          </div>
        )}
      </div>
    </DocsLayout>
  );
}
