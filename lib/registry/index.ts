import { FeatureConfig } from "../types";
import { init } from "./init";
import { follow } from "./follow";
import { subscribe } from "./subscribe";
import { upload } from "./upload";
import { booking } from "./booking";
import { auth } from "./auth";
import { payments } from "./payments";
import { ai } from "./ai";
import { products } from "./products";
import { copyToClipboard } from "./copy-to-clipboard";

export interface NavItem {
  title: string;
  href: string;
}

/**
 * Feature Registry
 * Single source of truth for all feature metadata.
 * Each entry maps to a folder in /content/features/[slug]/
 *
 * premium: false → free, no key needed
 * premium: true  → requires valid FEATURE101_KEY
 */
export const featureRegistry: FeatureConfig[] = [
  init,
  follow,
  copyToClipboard,
  subscribe,
  upload,
  booking,
  auth,
  payments,
  ai,
  // products,
];

export function groupFeaturesByCategory(): Record<string, FeatureConfig[]> {
  return featureRegistry
    .filter((feature) => feature.category !== "core")
    .reduce(
      (acc, feature) => {
        const category = feature.category;
        if (!acc[category]) acc[category] = [];
        acc[category].push(feature);
        return acc;
      },
      {} as Record<string, FeatureConfig[]>,
    );
}

export function getFeatureBySlug(slug: string): FeatureConfig | undefined {
  return featureRegistry.find((f) => f.slug === slug);
}
export function getFlatNavItems(): NavItem[] {
  const items: NavItem[] = [
    { title: "Introduction", href: "/docs/getting-started" },
    { title: "Installation", href: "/docs/installation" },
  ];
  const byCategory = groupFeaturesByCategory();
  for (const category in byCategory) {
    for (const feature of byCategory[category]) {
      items.push({
        title: feature.name,
        href: `/docs/features/${feature.slug}`,
      });
    }
  }
  return items;
}

export function getAdjacentNav(pathname: string): {
  prev: NavItem | null;
  next: NavItem | null;
} {
  const items = getFlatNavItems();
  const i = items.findIndex((item) => item.href === pathname);
  return {
    prev: i > 0 ? items[i - 1] : null,
    next: i >= 0 && i < items.length - 1 ? items[i + 1] : null,
  };
}
