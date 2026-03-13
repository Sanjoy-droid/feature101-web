"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { groupFeaturesByCategory } from "@/lib/registry";
import { categoryLabels, Category } from "@/lib/types";
import { ScrollArea } from "@/components/ui/scroll-area";

const docsNav = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/docs/getting-started" },
      { title: "Installation", href: "/docs/installation" },
    ],
  },
];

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
        "group relative flex items-center w-full rounded-md px-3 py-1.5 text-sm transition-all duration-150",
        isActive
          ? "bg-primary/10 text-primary font-medium"
          : "text-foreground/70 hover:bg-muted hover:text-foreground",
      )}
    >
      <span
        className={cn(
          "absolute left-0 top-1 bottom-1 w-0.5 rounded-full transition-all duration-150",
          isActive ? "bg-primary opacity-100" : "opacity-0",
        )}
      />
      {children}
    </Link>
  );
}

/**
 * SectionLabel — top-level section headings like "GETTING STARTED" and "FEATURES"
 * Bold, wide tracking, slightly muted. These are structural anchors.
 */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-widest text-foreground/50 flex items-center gap-1.5">
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/60 flex-shrink-0" />
      {children}
    </p>
  );
}

/**
 * CategoryLabel — sub-group labels like "ENGAGEMENT" within Features.
 *
 * Visual strategy: instead of competing with SectionLabel on brightness,
 * we use a completely different treatment:
 *   • Not all-caps — uses Title Case instead
 *   • A 2px left rule in primary color (low opacity) as a visual anchor
 *   • Slightly larger than the section label (12px vs 11px)
 *   • Italic to read as a descriptor, not a heading
 *   • Color drawn from primary hue at moderate opacity — readable but subordinate
 *
 * This lets it be legible without ever being confused for a section header.
 */
function CategoryLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-1 mt-3 first:mt-0 px-3">
      {/* Left accent rule */}
      <span
        className="block h-3 w-px flex-shrink-0 rounded-full bg-primary/40"
        aria-hidden="true"
      />
      <p className="text-[11px] font-medium tracking-wide text-primary/60 italic">
        {children}
      </p>
    </div>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const featuresByCategory = groupFeaturesByCategory();

  return (
    <aside className="fixed top-14 z-30 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 md:sticky md:block">
      <ScrollArea className="h-full py-6 pr-6 lg:py-8">
        <div className="w-full space-y-6">
          {/* ── Docs Navigation ────────────────────────── */}
          {docsNav.map((section) => (
            <div key={section.title}>
              <SectionLabel>{section.title}</SectionLabel>
              <div className="space-y-0.5">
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

          {/* ── Divider ────────────────────────────────── */}
          <div className="h-px bg-border/50" />

          {/* ── Features Navigation ────────────────────── */}
          <div className="space-y-1">
            <SectionLabel>Features</SectionLabel>

            {Object.entries(featuresByCategory).map(([category, features]) => (
              <div key={category}>
                <CategoryLabel>
                  {categoryLabels[category as Category] || category}
                </CategoryLabel>

                <div className="space-y-0.5">
                  {features.map((feature) => {
                    const isActive =
                      pathname === `/docs/features/${feature.slug}`;
                    return (
                      <NavLink
                        key={feature.slug}
                        href={`/docs/features/${feature.slug}`}
                        isActive={isActive}
                      >
                        {feature.name}
                        {feature.isNew && (
                          <span className="ml-auto rounded-sm bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-primary">
                            New
                          </span>
                        )}
                      </NavLink>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollArea>
    </aside>
  );
}
