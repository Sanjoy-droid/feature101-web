import Link from "next/link";
import { Package, Blocks } from "lucide-react";
import { OpenInAiMenu } from "@/components/open-in-ai-menu";
import { renderDescriptionWithLinks } from "@/lib/render/description";
import type { Feature } from "@/lib/types";
import type { FeatureConfig } from "@/lib/types";
import { NavArrows } from "@/components/nav-arrows";

interface FeatureHeaderProps {
  feature: Feature;
  config: FeatureConfig | null | undefined;
  markdown: string;
}

export function FeatureHeader({
  feature,
  config,
  markdown,
}: FeatureHeaderProps) {
  const allDeps = [
    ...(config?.dependencies || []),
    ...(config?.devDependencies || []),
  ];
  const hasShadcn =
    config?.shadcnComponents && config.shadcnComponents.length > 0;

  return (
    <>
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

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="scroll-m-20 text-3xl font-bold tracking-tight">
            {feature.name}
          </h1>
          <div className="flex items-center gap-1.5">
            <OpenInAiMenu
              pagePath={`/docs/features/${feature.slug}`}
              markdown={markdown}
              markdownHref={
                feature.locked
                  ? `/api/features/${feature.slug}/markdown/live`
                  : `/api/features/${feature.slug}/markdown`
              }
              locked={feature.locked}
            />

            <NavArrows pathname={`/docs/features/${feature.slug}`} />
          </div>
        </div>
        <p className="text-lg leading-relaxed text-muted-foreground">
          {renderDescriptionWithLinks(
            feature.description,
            feature.descriptionLinks,
          )}
        </p>
        <div className="flex flex-col gap-3 pt-1">
          {allDeps.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <Package className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50" />
              {allDeps.map((dep) => (
                <span
                  key={dep}
                  className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                >
                  {dep}
                </span>
              ))}
            </div>
          )}
          {hasShadcn && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="flex shrink-0 items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/50">
                <Blocks className="h-3 w-3" />
                shadcn/ui
              </span>
              {config!.shadcnComponents!.map((comp) => (
                <span
                  key={comp}
                  className="rounded-md border border-brand/20 bg-brand/[0.07] px-2 py-0.5 font-mono text-[11px] font-medium text-brand transition-colors"
                >
                  {comp}
                </span>
              ))}
              <span className="whitespace-nowrap pl-1 text-[11px] text-muted-foreground/50">
                auto-installed by CLI
              </span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
