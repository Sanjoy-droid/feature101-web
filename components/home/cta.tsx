import Link from "next/link";
import { ArrowRight, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimateIn } from "@/components/animate-in";
import { CopyCommand } from "@/components/feature-preview";

export function CTA() {
  return (
    <section className="cta-section border-t border-border/50 relative overflow-hidden">
      <div
        className="cta-glow-backdrop absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="cta-grain absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="dot-grid absolute inset-0 opacity-25"
        aria-hidden="true"
      />

      <div className="relative container py-16 md:py-28">
        <AnimateIn>
          <div className="flex flex-col items-center text-center gap-4">
            <p className="text-xs font-medium uppercase tracking-widest text-brand sm:text-sm">
              Ready to ship?
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
              Your first feature is{" "}
              <span className="hero-gradient-text">30 seconds</span> away.
            </h2>
            <p className="max-w-md text-sm text-muted-foreground sm:text-base">
              One command. No black-box dependencies. You own every line of
              code.
            </p>
            <div className="mt-2">
              <CopyCommand code="npx feature101@latest add follow" />
            </div>
            <div className="mt-2 flex w-full flex-col items-center gap-3 px-4 sm:w-auto sm:flex-row sm:px-0">
              <Button
                asChild
                size="lg"
                className="group glow-button w-full h-11 px-7 text-sm font-bold tracking-tight sm:w-auto sm:h-12 sm:px-9 sm:text-base bg-primary text-primary-foreground shadow-[0_0_16px_-4px_oklch(0.6_0.15_265/50%)] hover:brightness-110 hover:-translate-y-px active:translate-y-0 transition-all duration-150"
              >
                <Link href="/docs/installation">
                  Start Shipping
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" data-icon="inline-end" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="lg"
                asChild
                className="group w-full h-11 px-7 text-sm font-semibold sm:w-auto sm:h-12 sm:px-9 sm:text-base border border-[oklch(0.6_0.15_265/25%)] bg-[oklch(0.6_0.15_265/5%)] text-muted-foreground hover:border-[oklch(0.6_0.15_265/45%)] hover:bg-[oklch(0.6_0.15_265/10%)] hover:text-foreground hover:-translate-y-px active:translate-y-0 transition-all duration-150"
              >
                <Link href="/docs/features">
                  Browse Features
                  <ChevronRight className="h-4 w-4 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5" data-icon="inline-end" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="lg"
                asChild
                className="group w-full h-11 px-7 text-sm font-semibold sm:w-auto sm:h-12 sm:px-9 sm:text-base border border-border/50 bg-transparent text-muted-foreground/60 hover:border-border hover:text-muted-foreground hover:-translate-y-px active:translate-y-0 transition-all duration-150"
              >
                <a
                  href="https://www.npmjs.com/package/feature101"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on npm
                  <ExternalLink className="ml-2 h-3.5 w-3.5 opacity-50" data-icon="inline-end" />
                </a>
              </Button>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
