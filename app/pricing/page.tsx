import type { Metadata } from "next";
import { getProStatusAction } from "@/lib/pro.actions";
import { ProPricingCards } from "@/components/pro/ProPricingCards";
import { BackButton } from "@/components/back-button";

export const metadata: Metadata = {
  title: "Pricing — feature101",
  description:
    "Every free primitive, always free. Unlock the rest — once, or yearly.",
};

export default async function PricingPage() {
  const { plan } = await getProStatusAction();
  return (
    <main className="min-h-screen bg-background py-20 px-4">
      <div className="mx-auto max-w-4xl space-y-14">
        <BackButton />
        <div className="text-center space-y-3">
          <h1 className="text-5xl font-bold tracking-tighter sm:text-6xl">
            Simple pricing
          </h1>
          <p className="mx-auto max-w-sm text-base text-muted-foreground">
            Every free primitive, always free. Unlock the rest — once, or
            yearly.
          </p>
        </div>
        <ProPricingCards plan={plan} />
      </div>
    </main>
  );
}
