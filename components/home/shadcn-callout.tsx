import { Palette, ArrowRight, Check } from "lucide-react";
import { AnimateIn } from "@/components/animate-in";
import { shadcnComponentsList } from "@/lib/homepage-data";

export function ShadcnCallout() {
  return (
    <section className="border-t border-border/50">
      <div className="container py-12 md:py-20">
        <AnimateIn>
          <div className="shadcn-callout mx-auto max-w-4xl rounded-2xl border border-brand/20 bg-gradient-to-br from-brand/5 to-brand/[0.02] p-6 md:p-10">
            <div className="flex flex-col items-center gap-5 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3.5 py-1.5 text-xs font-medium text-brand">
                <Palette className="h-3.5 w-3.5" />
                shadcn/ui native
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                  Polished UI, automatically
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
                  Every feature declares the shadcn/ui components it needs. The
                  CLI installs them — production-grade, accessible UI without
                  any extra setup.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {shadcnComponentsList.map((comp) => (
                  <span
                    key={comp}
                    className="shadcn-badge rounded-md border border-brand/20 bg-brand/[0.08] px-2.5 py-1 font-mono text-xs text-brand"
                  >
                    {comp}
                  </span>
                ))}
              </div>

              {/* Before → after flow, plain language, no internal config exposed */}
              <div className="mt-1 flex w-full max-w-lg flex-col items-center gap-3 rounded-xl border border-border bg-card px-5 py-4 sm:flex-row sm:justify-between">
                <div className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
                  <span className="text-sm font-medium text-foreground">
                    &quot;follow&quot; needs a button
                  </span>
                  <span className="text-xs text-muted-foreground">
                    detected automatically
                  </span>
                </div>

                <ArrowRight className="h-4 w-4 shrink-0 rotate-90 text-muted-foreground sm:rotate-0" />

                <div className="flex flex-col items-center gap-1 text-center sm:items-end sm:text-right">
                  <span className="flex items-center gap-1.5 text-sm font-medium text-brand">
                    <Check className="h-3.5 w-3.5" />
                    Installed for you
                  </span>
                  <span className="text-xs text-muted-foreground">
                    no manual setup
                  </span>
                </div>
              </div>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
