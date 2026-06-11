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
      {/* navbar */}
      <div className="fixed left-0 right-0 top-0 z-50 flex h-11 items-center border-b border-border bg-background/90 px-4 backdrop-blur-md">
        <Link
          href={`/docs/features/${slug}`}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to {slug}
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <span className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
            feature101 / {slug}
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            live
          </span>
        </div>
      </div>

      {/* preview area */}
      <div
        className={`fixed inset-0 top-11 z-10 overflow-y-auto ${
          fullPage ? "" : "flex items-center justify-center"
        }`}
      >
        <LivePreviewRenderer slug={slug} />
      </div>
    </div>
  );
}
