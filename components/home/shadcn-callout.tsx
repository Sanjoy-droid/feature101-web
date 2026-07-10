import { Palette } from "lucide-react";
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
              <div
                className="mt-1 w-full max-w-lg rounded-xl border px-5 py-3 font-mono text-xs text-left leading-relaxed"
                style={{
                  background: "oklch(0.13 0.02 280)",
                  borderColor: "oklch(0.25 0.03 280 / 50%)",
                  color: "oklch(0.65 0.05 280)",
                }}
              >
                <span style={{ color: "oklch(0.6 0.15 265)" }}>
                  shadcnComponents
                </span>
                {': ["'}
                <span style={{ color: "oklch(0.75 0.18 150)" }}>button</span>
                {'"]  '}
                <span style={{ color: "oklch(0.45 0.05 280)" }}>
                  {"// declared in feature config"}
                </span>
                <br />
                <span style={{ color: "oklch(0.45 0.05 280)" }}>
                  {"// CLI auto-runs →"}
                </span>
                {" npx shadcn@latest add button"}
              </div>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
