import { NextRequest, NextResponse } from "next/server";
import { getProStatusAction } from "@/lib/pro.actions";
import { getFeature } from "@/lib/features";

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }
  const { plan } = await getProStatusAction();
  const isEntitled = plan !== null;
  const feature = getFeature(slug, isEntitled);
  return NextResponse.json({ locked: feature?.locked ?? false });
}
