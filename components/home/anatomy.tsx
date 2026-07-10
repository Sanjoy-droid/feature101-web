import { AnimateIn } from "@/components/animate-in";
import { SectionLabel } from "@/components/home/section-label";
import { anatomyLayers } from "@/lib/homepage-data";

export function Anatomy() {
  return (
    <section className="container py-12 md:py-24">
      <AnimateIn>
        <div className="mb-8 text-center md:mb-12">
          <SectionLabel>Anatomy of a feature</SectionLabel>
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
            What one command gives you
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground sm:text-base md:mt-3">
            Each primitive is a complete vertical slice — from UI to database.
            Not just a component.
          </p>
        </div>
      </AnimateIn>

      <div className="mx-auto max-w-5xl">
        <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 sm:pb-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible">
          {anatomyLayers.map((layer, i) => (
            <AnimateIn key={layer.label} delay={100 + i * 70}>
              <div
                className="anatomy-card-v2 group w-[200px] flex-shrink-0 snap-start rounded-xl border bg-card p-4 sm:w-[220px] md:w-auto md:h-full md:p-5 cursor-default"
                style={
                  {
                    "--card-glow-shadow": layer.glowShadow,
                    "--card-glow-border": layer.glowBorder,
                  } as React.CSSProperties
                }
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${layer.bg} md:h-10 md:w-10 transition-transform duration-200 group-hover:scale-110`}
                >
                  <layer.icon
                    className={`h-4 w-4 ${layer.color} md:h-5 md:w-5`}
                  />
                </div>
                <h3 className="mt-3 text-xs font-semibold tracking-tight sm:text-sm">
                  {layer.label}
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
                  {layer.description}
                </p>
                <pre className="mt-3 overflow-hidden rounded-lg bg-muted/50 p-2 font-mono text-[9px] leading-relaxed text-muted-foreground sm:text-[10px] sm:p-2.5">
                  {layer.code}
                </pre>
              </div>
            </AnimateIn>
          ))}
        </div>
        <div className="connector-line mx-auto mt-6 hidden h-px max-w-3xl lg:block" />
        <p className="mt-4 text-center text-[10px] text-muted-foreground/80 sm:text-xs">
          Component → Hook → Store → Server Action → Database Model
        </p>
      </div>
    </section>
  );
}
