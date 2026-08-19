// feature101-web/app/api/validate-key/route.ts

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { key } = await req.json();

    if (!key || typeof key !== "string") {
      return NextResponse.json({ valid: false, reason: "No key provided" });
    }

    // const license = await prisma.licenseKey.findUnique({
    //   where: { key },
    // });
    //
    // if (!license) {
    //   return NextResponse.json({ valid: false, reason: "Key not found" });
    // }
    //
    // if (!license.valid) {
    //   return NextResponse.json({
    //     valid: false,
    //     reason: "Key has been revoked",
    //   });
    // }

    return NextResponse.json({
      data: "temporary commented license response",
      // valid: true,
      // plan: license.plan,
      // email: license.email,
    });
  } catch (err) {
    console.error("validate-key error:", err);
    return NextResponse.json(
      { valid: false, reason: "Server error" },
      { status: 500 },
    );
  }
}
