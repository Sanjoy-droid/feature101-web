import type { Metadata } from "next";
import { getProStatusAction } from "@/lib/pro.actions";
import { ProPricingCards } from "@/components/pro/ProPricingCards";

export const metadata: Metadata = {
  title: "Pricing — feature101",
  description:
    "Every free primitive, always free. Pay once to unlock the rest.",
};

export default async function PricingPage() {
  const { isPro } = await getProStatusAction();

  return (
    <main className="min-h-screen bg-background py-20 px-4">
      <div className="mx-auto max-w-3xl space-y-14">
        <div className="text-center space-y-3">
          <h1 className="text-5xl font-bold tracking-tighter sm:text-6xl">
            Simple pricing
          </h1>
          <p className="mx-auto max-w-sm text-base text-muted-foreground">
            Every free primitive, always free. Pay once for the rest.
          </p>
        </div>
        <ProPricingCards isPro={isPro} />
      </div>
    </main>
  );
}
