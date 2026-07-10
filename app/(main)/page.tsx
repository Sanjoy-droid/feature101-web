import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { Stats } from "@/components/home/stats";
import { Anatomy } from "@/components/home/anatomy";
import { BeforeAfter } from "@/components/home/before-after";
import { Differentiators } from "@/components/home/differentiators";
import { Roadmap } from "@/components/home/roadmap";
import { HowItWorks } from "@/components/home/how-it-works";
import { ShadcnCallout } from "@/components/home/shadcn-callout";
import { FAQ } from "@/components/home/faq";
import { CTA } from "@/components/home/cta";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <main id="main-content" className="flex-1">
        <Hero />
        <Marquee />
        <Stats />
        <Anatomy />
        <BeforeAfter />
        <Differentiators />
        <Roadmap />
        <HowItWorks />
        <ShadcnCallout />
        <FAQ />
        <CTA />
      </main>
    </div>
  );
}
