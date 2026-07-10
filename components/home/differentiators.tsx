import { AnimateIn } from "@/components/animate-in";
import { SectionLabel } from "@/components/home/section-label";
import { differentiators } from "@/lib/homepage-data";

export function Differentiators() {
  return (
    <section className="border-t border-border/50 bg-muted/20">
      <div className="container py-12 md:py-24">
        <AnimateIn>
          <div className="mb-8 text-center md:mb-12">
            <SectionLabel>Philosophy</SectionLabel>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
              Built differently, on purpose
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground sm:text-base md:mt-3">
              Every design decision is intentional. Here&apos;s what separates
              feature101 from yet another component library.
            </p>
          </div>
        </AnimateIn>
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4">
          {differentiators.map((d, i) => (
            <AnimateIn key={d.label} delay={80 + i * 60}>
              <div className="differentiator-card group rounded-xl border bg-card p-5 transition-all duration-200 hover:-translate-y-1">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${d.bg} transition-all duration-200 group-hover:scale-110`}
                >
                  <d.icon className={`h-5 w-5 ${d.color}`} />
                </div>
                <h3 className="mt-4 text-sm font-semibold tracking-tight">
                  {d.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {d.description}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
