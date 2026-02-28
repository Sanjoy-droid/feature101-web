"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { featureRegistry } from "@/lib/registry";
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

export function Sidebar() {
  const pathname = usePathname();

  // Group features by category
  const featuresByCategory = featureRegistry.reduce(
    (acc, feature) => {
      const category = feature.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(feature);
      return acc;
    },
    {} as Record<string, typeof featureRegistry>
  );

  return (
    <aside className="fixed top-14 z-30 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 md:sticky md:block">
      <ScrollArea className="h-full py-6 pr-6 lg:py-8">
        <div className="w-full">
          {/* Docs Navigation */}
          {docsNav.map((section) => (
            <div key={section.title} className="pb-4">
              <h4 className="mb-1 rounded-md px-2 py-1 text-xs font-semibold uppercase tracking-wider text-foreground">
                {section.title}
              </h4>
              <div className="grid grid-flow-row auto-rows-max text-sm">
                {section.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group relative flex w-full items-center rounded-md px-2 py-1.5 transition-colors",
                      pathname === item.href
                        ? "font-medium text-emerald"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {pathname === item.href && (
                      <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-emerald" />
                    )}
                    <span className={cn(pathname === item.href && "ml-1")}>
                      {item.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {/* Features Navigation */}
          <div className="pb-4">
            <h4 className="mb-1 rounded-md px-2 py-1 text-xs font-semibold uppercase tracking-wider text-foreground">
              Features
            </h4>
            {Object.entries(featuresByCategory).map(([category, features]) => (
              <div key={category} className="mt-3">
                <h5 className="mb-1 px-2 text-[11px] font-medium uppercase tracking-widest text-muted-foreground/70">
                  {categoryLabels[category as Category] || category}
                </h5>
                <div className="grid grid-flow-row auto-rows-max text-sm">
                  {features.map((feature) => (
                    <Link
                      key={feature.slug}
                      href={`/docs/features/${feature.slug}`}
                      className={cn(
                        "group relative flex w-full items-center rounded-md px-2 py-1.5 transition-colors",
                        pathname === `/docs/features/${feature.slug}`
                          ? "font-medium text-emerald"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {pathname === `/docs/features/${feature.slug}` && (
                        <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-emerald" />
                      )}
                      <span className={cn(pathname === `/docs/features/${feature.slug}` && "ml-1")}>
                        {feature.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollArea>
    </aside>
  );
}
