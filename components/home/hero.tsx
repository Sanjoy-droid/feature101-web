import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TerminalDemo } from "@/components/terminal-demo";
import { FeaturePreview } from "@/components/feature-preview";
import { heroLiveSlugs } from "@/lib/homepage-data";

export function Hero() {
  return (
    <section className="relative -mt-14 overflow-hidden border-b border-border/50">
      <div className="dot-grid absolute inset-0" />
      <div className="hero-glow absolute inset-0" />
      <div className="hero-vignette absolute inset-0" />
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />
      <div className="hero-orb hero-orb-3" aria-hidden="true" />

      <div className="relative container pb-10 pt-[calc(2.5rem+3.5rem)] md:pb-14 md:pt-[calc(4.5rem+3.5rem)]">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_420px] lg:gap-14 xl:grid-cols-[1fr_460px]">
          <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left">
            <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-[oklch(0.6_0.15_265/35%)] bg-[oklch(0.6_0.15_265/10%)] px-3.5 py-1.5 text-xs text-primary backdrop-blur-sm shadow-[0_0_12px_-3px_oklch(0.6_0.15_265/20%)] sm:text-sm">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="font-medium tracking-tight">
                Not UI components — full-stack features
              </span>
            </div>

            <div className="animate-fade-in-up-delay-1 flex flex-col gap-3">
              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-[3.5rem] lg:leading-[1.07]">
                <span className="block">Full-stack features.</span>
                <span className="hero-gradient-text">Copy. Paste. Ship.</span>
              </h1>
              <p className="max-w-[500px] text-base text-muted-foreground sm:text-lg">
                Drop complete features into your{" "}
                <a
                  href="https://nextjs.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 underline-offset-2 hover:underline"
                >
                  Next.js
                </a>{" "}
                app with one command. You own every line.
              </p>
            </div>

            <div className="animate-fade-in-up-delay-2 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row lg:items-start">
              <Button
                asChild
                size="lg"
                className="group glow-button w-full h-11 px-7 text-sm font-bold tracking-tight sm:w-auto sm:h-12 sm:px-9 sm:text-base bg-primary text-primary-foreground shadow-[0_0_12px_-4px_oklch(0.6_0.15_265/35%)] hover:brightness-110 hover:-translate-y-px active:translate-y-0 transition-all duration-150"
              >
                <Link href="/docs/getting-started">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="lg"
                asChild
                className="group w-full h-11 px-7 text-sm font-semibold sm:w-auto sm:h-12 sm:px-9 sm:text-base border border-[oklch(0.6_0.15_265/30%)] bg-[oklch(0.6_0.15_265/6%)] text-foreground hover:border-[oklch(0.6_0.15_265/55%)] hover:bg-[oklch(0.6_0.15_265/12%)] hover:-translate-y-px active:translate-y-0 transition-all duration-150"
              >
                <Link href="/docs/features">
                  Browse Features
                  <ChevronRight className="h-4 w-4 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </Button>
            </div>

            <div className="animate-fade-in-up-delay-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground/50 sm:text-xs lg:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500/80" />
                </span>
                {heroLiveSlugs.join(" · ")}
              </span>
              <span className="opacity-40">·</span>
              <span>Next.js · Prisma · Zustand</span>
              <span className="opacity-40">·</span>
              <span>You own every line</span>
            </div>

            <div className="animate-fade-in-up-delay-3 flex flex-wrap items-center justify-center gap-1.5 lg:justify-start">
              <span className="text-[10px] text-muted-foreground/40 sm:text-[11px]">
                Built for:
              </span>
              {[
                "Next.js 14+",
                "TypeScript",
                "Prisma",
                "Zustand",
                "shadcn/ui",
              ].map((tech) => (
                <span
                  key={tech}
                  className="tech-chip rounded-full border border-border/60 bg-card/60 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground/70 backdrop-blur-sm sm:text-[11px]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="animate-fade-in-up-delay-4 hidden w-full lg:block mt-2">
              <div className="terminal-glow-ring">
                <TerminalDemo />
              </div>
            </div>
          </div>

          <div className="animate-fade-in-up-delay-3 hidden lg:flex items-start justify-center pt-2">
            <div className="feature-preview-float">
              <FeaturePreview />
            </div>
          </div>
        </div>

        <div className="animate-fade-in-up-delay-3 relative mt-10 flex justify-center lg:hidden">
          <div className="terminal-glow-ring w-full max-w-[600px]">
            <TerminalDemo />
          </div>
        </div>
      </div>
    </section>
  );
}
