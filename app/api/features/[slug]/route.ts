import { NextRequest, NextResponse } from "next/server";
import { getFeature } from "@/lib/features";
import { getFeatureBySlug } from "@/lib/registry";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  const config = getFeatureBySlug(slug);
  if (!config) {
    return NextResponse.json(
      { error: `Feature "${slug}" not found` },
      { status: 404 },
    );
  }

  const feature = getFeature(slug);
  if (!feature) {
    return NextResponse.json(
      { error: `Feature "${slug}" has no files` },
      { status: 404 },
    );
  }

  // Strip .txt extension from file paths (files are stored as .txt to avoid Next.js compilation)
  const files = feature.files.map((file) => ({
    path: file.path.replace(/\.txt$/, ""),
    content: file.content,
  }));

  return NextResponse.json({
    slug: config.slug,
    name: config.name,
    description: config.description,
    dependencies: config.dependencies ?? [],
    devDependencies: config.devDependencies ?? [],
    shadcnComponents: config.shadcnComponents ?? [],
    postInstall: config.postInstall ?? [],
    files,
  });
}
