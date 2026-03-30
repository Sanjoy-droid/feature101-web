// feature101-web/app/api/checkout/route.ts

import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = body.email as string | undefined;

    const productId = process.env.DODO_PRO_PRODUCT_ID!;
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL!;
    const isTest = process.env.DODO_ENV !== "live_mode";

    const apiUrl = isTest
      ? "https://test.dodopayments.com/checkouts"
      : "https://live.dodopayments.com/checkouts";

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.DODO_PAYMENTS_API_KEY}`,
      },
      body: JSON.stringify({
        product_cart: [{ product_id: productId, quantity: 1 }],
        customer: {
          email: email ?? "",
          name: email ?? "Customer",
        },
        return_url: `${baseUrl}/success`,
        feature_flags: {
          redirect_immediately: true, // skip Dodo's success page, use ours
        },
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("Dodo checkout error:", error);
      return NextResponse.json(
        { error: "Checkout failed", details: error },
        { status: 500 },
      );
    }

    const data = await response.json();
    return NextResponse.json({ url: data.checkout_url });
  } catch (err) {
    console.error("Checkout route error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
