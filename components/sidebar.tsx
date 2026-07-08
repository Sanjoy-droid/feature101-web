"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { groupFeaturesByCategory } from "@/lib/registry";
import { categoryLabels, Category } from "@/lib/types";
import { ScrollArea } from "@/components/ui/scroll-area";
import { featureRegistry } from "@/lib/registry";
import {
  BookOpen,
  Download,
  Zap,
  ExternalLink,
  ChevronRight,
} from "lucide-react";

/* ─── Static nav ─────────────────────────────────────────── */
const docsNav = [
  {
    title: "Getting Started",
    icon: BookOpen,
    items: [
      { title: "Introduction", href: "/docs/getting-started" },
      { title: "Installation", href: "/docs/installation" },
    ],
  },
];

/* ─── NavLink ─────────────────────────────────────────────── */
function NavLink({
  href,
  children,
  isActive,
}: {
  href: string;
  children: React.ReactNode;
  isActive: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex items-center gap-2 w-full rounded-lg px-3 py-1.5 text-sm transition-all duration-150 select-none",
        isActive
          ? "bg-primary/10 text-primary font-medium"
          : "text-muted-foreground/90  hover:text-muted-foreground/95 hover:bg-muted/70",
      )}
    >
      {/* Active glow bar */}
      <span
        className={cn(
          "absolute left-0 inset-y-1.5 w-[2.5px] rounded-full transition-all duration-200",
          isActive
            ? "bg-primary opacity-100 shadow-[0_0_6px_0px] shadow-primary/60"
            : "opacity-0 bg-primary",
        )}
      />

      {/* Content */}
      <span className="pl-1 flex-1 truncate">{children}</span>

      {/* Chevron — only on hover for inactive */}
      {!isActive && (
        <ChevronRight className="h-3 w-3 opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-30 group-hover:translate-x-0 shrink-0" />
      )}
    </Link>
  );
}

/* ─── SectionLabel ────────────────────────────────────────── */
function SectionLabel({
  children,
  count,
}: {
  children: React.ReactNode;
  count?: number;
}) {
  return (
    <div className="flex items-center gap-2 px-3 mb-1.5">
      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-foreground/90">
        {children}
      </p>
      {count !== undefined && (
        <span className="ml-auto inline-flex items-center rounded-full bg-primary/10 border border-primary/15 px-2.5 py-px text-[12px] font-bold leading-none text-primary/90 tabular-nums">
          {count}
        </span>
      )}
    </div>
  );
}

/* ─── CategoryLabel ───────────────────────────────────────── */
function CategoryLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 mb-0.5 px-3 text-[10px] font-semibold uppercase tracking-[0.1em] text-foreground/35 first:mt-1">
      {children}
    </p>
  );
}

/* ─── Divider ─────────────────────────────────────────────── */
function Divider() {
  return (
    <div className="relative my-2">
      <div className="h-[2px] bg-gradient-to-r from-transparent via-border to-transparent shadow-[0_0_6px_hsl(var(--border)/0.25)]" />
    </div>
  );
}

/* ─── Sidebar ─────────────────────────────────────────────── */
export function Sidebar() {
  const pathname = usePathname();
  const featuresByCategory = groupFeaturesByCategory();
  const totalFeatures = featureRegistry.filter(
    (f) => f.category !== "core",
  ).length;

  return (
    <aside className="fixed top-14 z-30 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 md:sticky md:block">
      <ScrollArea className="h-full">
        <div className="py-6 pr-4 lg:py-8">
          <div className="w-full space-y-5">
            {/* ── Docs nav ──────────────────────────────────── */}
            {docsNav.map((section) => (
              <div key={section.title}>
                <SectionLabel>{section.title}</SectionLabel>
                <div className="space-y-px">
                  {section.items.map((item) => (
                    <NavLink
                      key={item.href}
                      href={item.href}
                      isActive={pathname === item.href}
                    >
                      {item.title}
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}

            <Divider />

            {/* ── Features nav ──────────────────────────────── */}
            <div>
              <SectionLabel count={totalFeatures}>Features</SectionLabel>

              <div className="space-y-px">
                {Object.entries(featuresByCategory).map(
                  ([category, features]) => (
                    <div key={category}>
                      {/* <CategoryLabel> */}
                      {/*   {categoryLabels[category as Category] || category} */}
                      {/* </CategoryLabel> */}

                      {features.map((feature) => {
                        const isActive =
                          pathname === `/docs/features/${feature.slug}`;
                        return (
                          <NavLink
                            key={feature.slug}
                            href={`/docs/features/${feature.slug}`}
                            isActive={isActive}
                          >
                            <span className="flex-1 truncate">
                              {feature.name}
                            </span>
                            {feature.isNew && (
                              <span className="ml-auto shrink-0 rounded-sm bg-primary/12 border border-primary/20 px-1.5 py-px text-[9px] font-bold leading-none text-primary tracking-wide">
                                NEW
                              </span>
                            )}
                          </NavLink>
                        );
                      })}
                    </div>
                  ),
                )}
              </div>
            </div>

            <Divider />

            {/* ── Footer strip ──────────────────────────────── */}
            <div className="px-1">
              <div className="space-y-px rounded-xl border border-border/40 bg-muted/25 p-1">
                <a
                  href="https://www.npmjs.com/package/feature101"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 rounded-lg px-2 py-2 text-xs text-foreground/60 transition-all duration-150 hover:bg-background hover:text-foreground/90 hover:shadow-sm"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-md border border-border/50 bg-background transition-colors group-hover:border-primary/30 group-hover:bg-primary/8">
                    <Download className="h-3 w-3 transition-colors group-hover:text-primary" />
                  </div>
                  <span className="font-medium">npm · feature101</span>
                  <ExternalLink className="ml-auto h-2.5 w-2.5 opacity-0 -translate-x-0.5 transition-all duration-150 group-hover:opacity-60 group-hover:translate-x-0" />
                </a>

                <div className="flex items-center gap-2.5 rounded-lg px-2 py-1.5">
                  <div className="flex h-6 w-6 items-center justify-center rounded-md border border-primary/15 bg-primary/6">
                    <Zap className="h-3 w-3 text-primary/60" />
                  </div>
                  <span className="text-[10px] font-mono text-foreground/40 tracking-wide">
                    v0.1.0
                  </span>
                  <span className="ml-auto rounded-full border border-emerald-500/20 bg-emerald-500/8 px-1.5 py-px text-[9px] font-semibold text-emerald-500/70 leading-none">
                    beta
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
    </aside>
  );
}
