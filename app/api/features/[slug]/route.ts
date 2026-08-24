import { NextRequest, NextResponse } from "next/server";
import { getFeature } from "@/lib/features";
import { getFeatureBySlug } from "@/lib/registry";
import { prisma } from "@/lib/prisma";
import { Feature } from "@/lib/types";

// Premium features only — persists for the lifetime of the server process.
// First premium request reads disk, every request after is pure memory.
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

  // Free features → redirect to pre-generated static JSON
  // Static file is served by Vercel CDN directly, no function needed
  if (!config.premium) {
    return NextResponse.redirect(
      new URL(`/registry/${slug}.json`, req.url),
      { status: 301 }, // permanent — CDN and clients can cache this redirect
    );
  }

  // Premium gate — stays dynamic (needs per-request license check)
  const key = req.headers.get("x-feature101-key");
  if (!key) {
    return NextResponse.json(
      {
        error: "🔒 This is a Pro feature. A license key is required.",
        upgrade: "https://www.feature101.dev/pricing",
      },
      { status: 403 },
    );
  }

  const license = await prisma.license.findUnique({ where: { key } });
  if (!license || license.status !== "ACTIVE") {
    const messages: Record<string, string> = {
      REFUNDED:
        "🔒 This license was refunded. Purchase again at feature101.dev/pricing",
      EXPIRED:
        "🔒 Your Pro Yearly subscription has expired. Renew at feature101.dev/pricing",
      CANCELLED:
        "🔒 Your Pro Yearly subscription was cancelled. Resubscribe at feature101.dev/pricing",
    };
    return NextResponse.json(
      {
        error: license
          ? (messages[license.status] ?? "🔒 Invalid license key.")
          : "🔒 Invalid license key.",
        upgrade: "https://www.feature101.dev/pricing",
      },
      { status: 403 },
    );
  }

  // Premium: still uses in-memory cache for file reads
  if (!featureCache.has(slug)) {
    featureCache.set(slug, getFeature(slug, true));
  }

  const feature = featureCache.get(slug);
  if (!feature) {
    return NextResponse.json(
      { error: `Feature "${slug}" has no files` },
      { status: 404 },
    );
  }

  return NextResponse.json(
    {
      slug: config.slug,
      name: config.name,
      description: config.description,
      dependencies: config.dependencies ?? [],
      devDependencies: config.devDependencies ?? [],
      shadcnComponents: config.shadcnComponents ?? [],
      installCommands: config.installCommands ?? {
        npm: [],
        pnpm: [],
        yarn: [],
        bun: [],
      },
      postInstall: config.postInstall ?? [],
      files: feature.files.map((f) => {
        const cleanPath = f.path.replace(/\.txt$/, "");
        if (f.encoding === "base64") {
          return {
            path: cleanPath,
            encoding: "binary" as const,
            url: `https://www.feature101.dev/registry/files/${config.slug}/${f.name}`,
          };
        }
        return { path: cleanPath, content: f.content };
      }),
    },
    {
      headers: {
        "Cache-Control": "no-store", // premium — never cache
      },
    },
  );
}
