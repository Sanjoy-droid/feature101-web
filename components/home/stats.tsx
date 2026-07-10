import { ArrowRight } from "lucide-react";
import { AnimateIn } from "@/components/animate-in";
import { statsStrip } from "@/lib/homepage-data";

export function Stats() {
  return (
    <section className="border-b border-border/40 bg-muted/15">
      <div className="container py-7 md:py-9">
        <AnimateIn>
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-border/40">
            {statsStrip.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center gap-1 px-3 text-center sm:px-6"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-medium text-muted-foreground/30 line-through sm:text-base">
                    {s.before}
                  </span>
                  <ArrowRight className="h-3 w-3 shrink-0 text-brand/40" />
                  <span className="stat-shimmer font-mono text-sm font-bold sm:text-base">
                    {s.after}
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground/55 sm:text-[11px]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
