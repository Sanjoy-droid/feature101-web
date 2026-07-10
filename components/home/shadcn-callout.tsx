import { Palette, ArrowRight, Check } from "lucide-react";
import { AnimateIn } from "@/components/animate-in";
import { shadcnComponentsList } from "@/lib/homepage-data";

export function ShadcnCallout() {
  return (
    <section className="border-t border-border/50">
      <div className="container py-12 md:py-20">
        <AnimateIn>
          <div
            className="shadcn-callout mx-auto max-w-4xl rounded-2xl border p-6 md:p-10"
            style={{
              borderColor: "oklch(0.6 0.15 265 / 22%)",
              background:
                "linear-gradient(135deg, oklch(0.6 0.15 265 / 5%) 0%, oklch(0.6 0.15 265 / 2%) 100%)",
            }}
          >
            <div className="flex flex-col items-center gap-5 text-center">
              <div
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium"
                style={{
                  background: "oklch(0.6 0.15 265 / 12%)",
                  color: "oklch(0.65 0.15 265)",
                  border: "1px solid oklch(0.6 0.15 265 / 25%)",
                }}
              >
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
                    className="shadcn-badge rounded-md px-2.5 py-1 font-mono text-xs"
                    style={{
                      background: "oklch(0.6 0.15 265 / 8%)",
                      color: "oklch(0.6 0.15 265)",
                      border: "1px solid oklch(0.6 0.15 265 / 18%)",
                    }}
                  >
                    {comp}
                  </span>
                ))}
              </div>

              {/* Before → after flow, plain language, no internal config exposed */}
              <div
                className="mt-1 flex w-full max-w-lg flex-col items-center gap-3 rounded-xl border px-5 py-4 sm:flex-row sm:justify-between"
                style={{
                  background: "oklch(0.13 0.02 280)",
                  borderColor: "oklch(0.25 0.03 280 / 50%)",
                }}
              >
                <div className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
                  <span
                    className="text-sm font-medium"
                    style={{ color: "oklch(0.85 0.02 280)" }}
                  >
                    &quot;follow&quot; needs a button
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: "oklch(0.5 0.03 280)" }}
                  >
                    detected automatically
                  </span>
                </div>

                <ArrowRight
                  className="h-4 w-4 shrink-0 rotate-90 sm:rotate-0"
                  style={{ color: "oklch(0.45 0.05 280)" }}
                />

                <div className="flex flex-col items-center gap-1 text-center sm:items-end sm:text-right">
                  <span
                    className="flex items-center gap-1.5 text-sm font-medium"
                    style={{ color: "oklch(0.65 0.15 265)" }}
                  >
                    <Check className="h-3.5 w-3.5" />
                    Installed for you
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: "oklch(0.5 0.03 280)" }}
                  >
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
