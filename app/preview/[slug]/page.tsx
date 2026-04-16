import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  LiveDemoRenderer,
  hasLiveDemoComponent,
} from "@/lib/live-demo-registry";
import { getFeatureBySlug } from "@/lib/registry";

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = getFeatureBySlug(slug);

  if (!config || !hasLiveDemoComponent(slug)) {
    notFound();
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-border/50 px-6">
        <Link
          href={`/docs/features/${slug}`}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to docs
        </Link>
        <span className="text-sm font-medium">{config.name}</span>
        <span className="text-xs text-muted-foreground/50">
          feature101 preview
        </span>
      </header>
      <main className="flex flex-1 items-center justify-center overflow-auto p-8">
        <LiveDemoRenderer slug={slug} />
      </main>
    </div>
  );
}
