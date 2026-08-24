import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { buildFeatureMarkdown } from "@/lib/markdown/feature-markdown";
import { getFeatureBySlug } from "@/lib/registry";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const config = getFeatureBySlug(slug);
  if (!config) {
    return new NextResponse("Not found", { status: 404 });
  }

  let isEntitled = false;
  if (config.premium) {
    const session = await auth.api.getSession({ headers: await headers() });
    if (session) {
      const license = await prisma.license.findUnique({
        where: { userId: session.user.id },
      });
      isEntitled = license?.status === "ACTIVE";
    }
  }

  const markdown = buildFeatureMarkdown(slug, isEntitled) ?? "";
  return new NextResponse(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
