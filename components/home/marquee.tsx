import { marqueeFeatures } from "@/lib/homepage-data";

export function Marquee() {
  return (
    <section
      className="relative border-b border-border/40 overflow-hidden bg-muted/10"
      aria-label="Feature registry"
    >
      <div className="marquee-fade-left absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none" />
      <div className="marquee-fade-right absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none" />
      <div className="py-3 sm:py-4">
        <div className="marquee-track flex gap-2.5">
          {[...marqueeFeatures, ...marqueeFeatures].map((slug, i) => (
            <span
              key={i}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border/50 bg-card/60 px-3 py-1 font-mono text-[10px] text-muted-foreground/50 backdrop-blur-sm sm:text-[11px]"
            >
              <span className="h-1 w-1 rounded-full bg-brand/40" />
              {slug}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
