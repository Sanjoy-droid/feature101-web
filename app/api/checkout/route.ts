// feature101-web/app/api/checkout/route.ts

import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = body.email as string | undefined;

    const productId = process.env.DODO_PRO_PRODUCT_ID!;
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL!;

    const payload: Record<string, unknown> = {
      product_cart: [{ product_id: productId, quantity: 1 }],
      payment_link: true,
      success_url: `${baseUrl}/success`,
      billing: {
        city: "NA",
        country: "US",
        state: "NA",
        street: "NA",
        zipcode: "00000",
      },
    };

    if (email) {
      payload.customer = { email };
    }

    const response = await fetch("https://api.dodopayments.com/payments", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.DODO_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("Dodo checkout error:", error);
      return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
    }

    const data = await response.json();
    return NextResponse.json({ url: data.payment_link });
  } catch (err) {
    console.error("Checkout route error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
