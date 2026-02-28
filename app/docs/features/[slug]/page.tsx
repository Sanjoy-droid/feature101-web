import { notFound } from "next/navigation";
import { DocsLayout } from "@/components/docs-layout";
import { FeatureContent } from "@/components/feature-content";
import { getFeature, getAllFeatureSlugs } from "@/lib/features";
import { Badge } from "@/components/ui/badge";
import { categoryLabels, Category } from "@/lib/types";
import { CodeBlock } from "@/components/code-block";
import { DemoRenderer, hasDemoComponent } from "@/lib/demo-registry";

interface FeaturePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllFeatureSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function FeaturePage({ params }: FeaturePageProps) {
  const { slug } = await params;
  const feature = getFeature(slug);

  if (!feature) {
    notFound();
  }

  return (
    <DocsLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <div className="flex items-center gap-3">
            <h1
              className="scroll-m-20 text-3xl font-bold tracking-tight 
              "
            >
              {feature.name}
            </h1>
            <Badge
              variant="outline"
              className="border-emerald/30 bg-emerald/5 text-emerald text-xs font-medium"
            >
              {categoryLabels[feature.category as Category] || feature.category}
            </Badge>
          </div>
          <p className="mt-2 text-lg text-muted-foreground">
            {feature.description}
          </p>
        </div>

        {/* Demo Section */}
        {hasDemoComponent(slug) && (
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Preview
            </h3>
            <div className="flex items-center justify-center rounded-xl border border-emerald/10 bg-card py-20">
              <DemoRenderer slug={slug} />
            </div>
          </div>
        )}

        {/* CLI Command */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Install via CLI
          </h3>
          <CodeBlock
            code={`npx feature101@latest add ${feature.slug}`}
            language="bash"
          />
        </div>

        {/* Code & README Tabs */}
        {feature.files.length > 0 ? (
          <FeatureContent feature={feature} />
        ) : (
          <div className="rounded-xl border border-dashed p-8 text-center">
            <p className="text-muted-foreground">
              No code files available yet. Check back soon!
            </p>
          </div>
        )}
      </div>
    </DocsLayout>
  );
}
