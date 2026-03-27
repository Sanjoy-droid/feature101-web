import Link from "next/link";
import { notFound } from "next/navigation";
import { DocsLayout } from "@/components/docs-layout";

import { Callout } from "@/components/callout";
import { FeatureContent } from "@/components/feature-content";
import { getFeature, getAllFeatureSlugs } from "@/lib/features";
import { Badge } from "@/components/ui/badge";
import { categoryLabels, Category } from "@/lib/types";
import { CodeBlock } from "@/components/code-block";
import { DemoRenderer, hasDemoComponent } from "@/lib/demo-registry";
import { getFeatureBySlug, featureRegistry } from "@/lib/registry";
import { Package, FileCode } from "lucide-react";
import { PropsTable } from "@/components/props-table";

interface FeaturePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllFeatureSlugs();
  return slugs.map((slug) => ({ slug }));
}

function getRelatedFeatures(slug: string, category: string) {
  return featureRegistry
    .filter((f) => f.category === category && f.slug !== slug)
    .slice(0, 3);
}

export default async function FeaturePage({ params }: FeaturePageProps) {
  const { slug } = await params;
  const feature = getFeature(slug);
  const config = getFeatureBySlug(slug);

  const importLine = config?.postInstall
    ?.find((s) => s.startsWith("Import:"))
    ?.replace("Import: ", "");

  const usageLine = config?.postInstall
    ?.find((s) => s.startsWith("Usage:"))
    ?.replace("Usage: ", "");

  if (!feature) {
    notFound();
  }

  console.log(config);
  const allDeps = [
    ...(config?.dependencies || []),
    ...(config?.devDependencies || []),
  ];
  console.log(allDeps);
  const relatedFeatures = getRelatedFeatures(slug, feature.category as string);

  return (
    <DocsLayout>
      <div className="space-y-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link
            href="/docs/getting-started"
            className="transition-colors hover:text-foreground"
          >
            Docs
          </Link>
          <span className="text-muted-foreground/40">/</span>
          <Link
            href="/docs/features"
            className="transition-colors hover:text-foreground"
          >
            Features
          </Link>
          <span className="text-muted-foreground/40">/</span>
          <span className="font-medium text-foreground">{feature.name}</span>
        </nav>

        {/* Header */}
        <div>
          <div className="flex items-center gap-3">
            <h1 className="scroll-m-20 text-3xl font-bold tracking-tight">
              {feature.name}
            </h1>
            <Badge
              variant="outline"
              className="border-brand/30 bg-brand/5 text-brand text-xs font-medium"
            >
              {categoryLabels[feature.category as Category] || feature.category}
            </Badge>
          </div>
          <p className="mt-2 text-lg text-muted-foreground">
            {feature.description}
          </p>

          {/* Meta: dependencies + file count */}
          <div className="mt-4 flex flex-col gap-3">
            {/* npm deps */}
            {allDeps.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <Package className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" />
                {allDeps.map((dep) => (
                  <span
                    key={dep}
                    className="rounded-md bg-muted px-2 py-0.5 font-mono text-[12px] text-muted-foreground"
                  >
                    {dep}
                  </span>
                ))}
              </div>
            )}

            {/* shadcn components */}
            {config?.shadcnComponents && config.shadcnComponents.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60">
                  shadcn/ui
                </span>
                {config.shadcnComponents.map((comp) => (
                  <span
                    key={comp}
                    className="rounded-md border border-brand/25 bg-brand/10 px-2 py-0.5 font-mono text-[12px] text-brand"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            )}

            {/* file count */}
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground/60">
              <FileCode className="h-3.5 w-3.5" />
              <span>
                {feature.files.length} file
                {feature.files.length !== 1 ? "s" : ""}
              </span>
            </div>
          </div>
        </div>

        {/* Demo Section */}
        {hasDemoComponent(slug) && (
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Preview
            </h2>
            <div className="flex items-center justify-center rounded-xl border border-brand/10 bg-card/95 py-40">
              <DemoRenderer slug={slug} />
            </div>
          </div>
        )}

        {/* CLI Command */}
        <div className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Install via CLI
          </h2>
          <CodeBlock
            code={`npx feature101@latest add ${feature.slug}`}
            language="bash"
          />
        </div>
        <Callout variant="warning" title="Database setup required">
          This feature includes a Prisma model. The CLI runs{" "}
          <code className="...">prisma db push</code> automatically if{" "}
          <code className="...">DATABASE_URL</code> is set at install time. If
          not, add it to <code className="...">.env</code> then run:
          <CodeBlock code="npx prisma db push" language="bash" />
          Skip this and your app will throw:{" "}
          <code className="...">table does not exist</code>.
        </Callout>
        {/* Import */}
        {importLine && (
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Import
            </h2>
            <CodeBlock code={importLine} language="ts" />
          </div>
        )}

        {/* Usage */}
        {usageLine && (
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Usage
            </h2>
            <CodeBlock code={usageLine} language="tsx" />
          </div>
        )}

        {/* Props Table */}
        {config?.props && config.props.length > 0 && (
          <PropsTable props={config.props} />
        )}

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

        {/* Related Features */}
        {relatedFeatures.length > 0 && (
          <div className="border-t border-border/50 pt-8">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Pairs well with
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {relatedFeatures.map((rf) => (
                <Link
                  key={rf.slug}
                  href={`/docs/features/${rf.slug}`}
                  className="group rounded-xl border bg-card p-4 transition-colors hover:border-brand/30"
                >
                  <h3 className="text-sm font-semibold tracking-tight transition-colors group-hover:text-brand">
                    {rf.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {rf.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </DocsLayout>
  );
}
