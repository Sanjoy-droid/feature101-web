import { NextRequest, NextResponse } from "next/server";
import { getProStatusAction } from "@/lib/pro.actions";
import { getFeature } from "@/lib/features";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const { plan } = await getProStatusAction();
  const isEntitled = plan !== null;
  const feature = getFeature(slug, isEntitled);
  if (!feature) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(feature);
}
