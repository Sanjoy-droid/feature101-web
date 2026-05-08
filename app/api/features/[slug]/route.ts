import { NextRequest, NextResponse } from "next/server";
import { getFeature } from "@/lib/features";
import { getFeatureBySlug } from "@/lib/registry";
import { prisma } from "@/lib/prisma";
import { Feature } from "@/lib/types";

/* ─────────────────────────────────────────────────
   Module-level cache — persists across requests
   for the lifetime of the server process.
   First request reads disk, every request after
   is pure memory.
───────────────────────────────────────────────── */
const featureCache = new Map<string, Feature | null>();

export async function GET(
  req: NextRequest,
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

  // Premium gate — DB check cannot be cached (key could be revoked)
  if (config.premium) {
    const key = req.headers.get("x-feature101-key");
    if (!key) {
      return NextResponse.json(
        {
          error: "🔒 This is a Pro feature. A license key is required.",
          upgrade: "https://feature101.xyz/pricing",
        },
        { status: 403 },
      );
    }

    const license = await prisma.licenseKey.findUnique({ where: { key } });

    if (!license || !license.valid) {
      return NextResponse.json(
        {
          error: "🔒 Invalid or revoked license key.",
          upgrade: "https://feature101.xyz/pricing",
        },
        { status: 403 },
      );
    }

    if (license.expiresAt && license.expiresAt < new Date()) {
      return NextResponse.json(
        {
          error: "🔒 Your license has expired. Renew at feature101.xyz/pricing",
          upgrade: "https://feature101.xyz/pricing",
        },
        { status: 403 },
      );
    }
  }

  // Cache check — only file reads are cached, not the license check above
  if (!featureCache.has(slug)) {
    featureCache.set(slug, getFeature(slug));
  }

  const feature = featureCache.get(slug);
  if (!feature) {
    return NextResponse.json(
      { error: `Feature "${slug}" has no files` },
      { status: 404 },
    );
  }

  const files = feature.files.map((file) => ({
    path: file.path.replace(/\.txt$/, ""),
    content: file.content,
  }));

  return NextResponse.json(
    {
      slug: config.slug,
      name: config.name,
      description: config.description,
      dependencies: config.dependencies ?? [],
      devDependencies: config.devDependencies ?? [],
      shadcnComponents: config.shadcnComponents ?? [],
      installCommands: config.installCommands ?? [],
      postInstall: config.postInstall ?? [],
      files,
    },
    {
      headers: {
        // Free features: cache at CDN edge for 5 min
        // Premium: no CDN cache (key is per-request auth)
        "Cache-Control": config.premium
          ? "no-store"
          : "public, s-maxage=300, stale-while-revalidate=600",
      },
    },
  );
}
