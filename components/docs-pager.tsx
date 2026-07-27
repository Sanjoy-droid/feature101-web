"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { groupFeaturesByCategory } from "@/lib/registry";

interface NavItem {
  title: string;
  href: string;
}

export function DocsPager() {
  const pathname = usePathname();

  // Reconstruct the full flat navigation list
  const navItems: NavItem[] = [
    { title: "Introduction", href: "/docs/getting-started" },
    { title: "Installation", href: "/docs/installation" },
  ];

  const featuresByCategory = groupFeaturesByCategory();
  // We can just iterate over all features
  for (const category in featuresByCategory) {
    for (const feature of featuresByCategory[category]) {
      navItems.push({
        title: feature.name,
        href: `/docs/features/${feature.slug}`,
      });
    }
  }

  const activeIndex = navItems.findIndex((item) => item.href === pathname);
  const prev = activeIndex > 0 ? navItems[activeIndex - 1] : null;
  const next =
    activeIndex >= 0 && activeIndex < navItems.length - 1
      ? navItems[activeIndex + 1]
      : null;

  if (!prev && !next) {
    return null;
  }

  return (
    <div className="flex flex-row items-center justify-between pt-10">
      {prev ? (
        <Link
          href={prev.href}
          className="group flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="group-hover:underline">{prev.title}</span>
        </Link>
      ) : (
        <div />
      )}
      {next && (
        <Link
          href={next.href}
          className="group flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="group-hover:underline">{next.title}</span>
        </Link>
      )}
    </div>
  );
}
