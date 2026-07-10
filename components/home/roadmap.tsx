import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { AnimateIn } from "@/components/animate-in";
import { SectionLabel } from "@/components/home/section-label";
import { liveFeatures } from "@/lib/homepage-data";

export function Roadmap() {
  return (
    <section className="border-t border-border/50">
      <div className="container py-12 md:py-20">
        <AnimateIn>
          <div className="mb-8 text-center md:mb-12">
            <SectionLabel>The registry</SectionLabel>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
              {liveFeatures.length} full-stack primitives, live today
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground sm:text-base md:mt-3">
              Each one is a complete vertical slice — component, hook, store,
              server action, and Prisma model. New primitives ship continuously.
            </p>
          </div>
        </AnimateIn>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {liveFeatures.map((feature, index) => (
            <AnimateIn
              key={feature.slug}
              delay={80 + index * 50}
              className="h-full"
            >
              <div className="category-glow-wrapper h-full rounded-[13px] p-px">
                <Link
                  href={`/docs/features/${feature.slug}`}
                  className="category-card category-card-available group flex h-full flex-col cursor-pointer rounded-xl border-0 bg-card p-4 sm:p-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 sm:h-10 sm:w-10 transition-transform duration-200 group-hover:scale-110">
                      <feature.icon className="h-4 w-4 text-brand sm:h-5 sm:w-5" />
                    </div>
                    <Badge
                      variant="outline"
                      className="border-brand/30 bg-brand/5 text-[10px] font-medium text-brand"
                    >
                      Live
                    </Badge>
                  </div>
                  <h3 className="mt-3 text-sm font-semibold tracking-tight sm:mt-4 sm:text-base group-hover:text-brand transition-colors">
                    {feature.label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </Link>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
