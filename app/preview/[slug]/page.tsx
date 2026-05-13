import { notFound } from "next/navigation";
import { hasLivePreview, isFullPagePreview } from "@/lib/demo-registry";
import { LivePreviewRenderer } from "@/lib/demo-renderer";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PreviewPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PreviewPage({ params }: PreviewPageProps) {
  const { slug } = await params;

  if (!hasLivePreview(slug)) {
    notFound();
  }

  const fullPage = isFullPagePreview(slug);

  return (
    <div className="relative min-h-screen bg-background">
      <div className="fixed left-0 right-0 top-0 z-50 flex h-10 items-center border-b border-border/40 bg-background/80 px-4 backdrop-blur-sm">
        <Link
          href={`/docs/features/${slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to {slug}
        </Link>
        <span className="ml-auto font-mono text-xs text-muted-foreground/50">
          feature101 / {slug} — live preview
        </span>
      </div>
      {fullPage ? (
        <div className="pt-10">
          <LivePreviewRenderer slug={slug} />
        </div>
      ) : (
        <div className="flex min-h-screen items-center justify-center pt-10">
          <LivePreviewRenderer slug={slug} />
        </div>
      )}
    </div>
  );
}
