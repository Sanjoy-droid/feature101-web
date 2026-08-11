import { buildFeatureMarkdown } from "@/lib/markdown/feature-markdown";
import { getAllFeatureSlugs } from "@/lib/features";

export const dynamic = "force-static";

export async function generateStaticParams() {
  return getAllFeatureSlugs().map((slug) => ({ slug }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const markdown = buildFeatureMarkdown(slug);
  if (!markdown) {
    return new Response("Not found", { status: 404 });
  }
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
