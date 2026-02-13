import { notFound } from "next/navigation";
import Image from "next/image";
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
      <div className="space-y-6">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2">
            <h1 className="scroll-m-20 text-3xl font-bold tracking-tight">
              {feature.name}
            </h1>
            <Badge variant="secondary">
              {categoryLabels[feature.category as Category] || feature.category}
            </Badge>
          </div>
          <p className="mt-2 text-lg text-muted-foreground">
            {feature.description}
          </p>
        </div>
        {/* Demo Section - Conditionally render if demo exists */}
        {hasDemoComponent(slug) && (
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">Demo</h3>
            <div className="flex items-center justify-center rounded-lg border bg-background py-20">
              <DemoRenderer slug={slug} />
            </div>
          </div>
        )}

        {/* Demo GIF */}
        {/* {feature.demoGif && ( */}
        {/*   <div className="overflow-hidden rounded-lg border"> */}
        {/*     <Image */}
        {/*       src={feature.demoGif} */}
        {/*       alt={`${feature.name} demo`} */}
        {/*       width={800} */}
        {/*       height={400} */}
        {/*       className="w-full" */}
        {/*       unoptimized // ← Add this for GIFs */}
        {/*     /> */}
        {/*   </div> */}
        {/* )} */}

        {/* CLI Command */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-muted-foreground">
            Install via CLI
          </h3>
          <CodeBlock
            code={`npx feature101@latest add ${feature.slug}`}
            language="bash"
          />
        </div>

        {/* Demo GIF */}

        {/* Code & README Tabs */}
        {feature.files.length > 0 ? (
          <FeatureContent feature={feature} />
        ) : (
          <div className="rounded-lg border border-dashed p-8 text-center">
            <p className="text-muted-foreground">
              No code files available yet. Check back soon!
            </p>
          </div>
        )}
      </div>
    </DocsLayout>
  );
}
