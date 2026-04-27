// feature101-web/app/api/features/[slug]/route.ts

import { NextRequest, NextResponse } from "next/server";
import { getFeature } from "@/lib/features";
import { getFeatureBySlug } from "@/lib/registry";
import { prisma } from "@/lib/prisma";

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

  // 🔒 Premium gate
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

    const license = await prisma.licenseKey.findUnique({
      where: { key },
    });

    if (!license || !license.valid) {
      return NextResponse.json(
        {
          error: "🔒 Invalid or revoked license key.",
          upgrade: "https://feature101.xyz/pricing",
        },
        { status: 403 },
      );
    }
    // ← new: check expiry for yearly keys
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

  const feature = getFeature(slug);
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

  return NextResponse.json({
    slug: config.slug,
    name: config.name,
    description: config.description,
    dependencies: config.dependencies ?? [],
    devDependencies: config.devDependencies ?? [],
    shadcnComponents: config.shadcnComponents ?? [],
    installCommands: config.installCommands ?? [], // ← add this
    postInstall: config.postInstall ?? [],
    files,
  });
}
