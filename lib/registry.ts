import { FeatureConfig } from "./types";

/**
 * Feature Registry
 * Add new features here. Each entry maps to a folder in /content/features/[slug]/
 */
export const featureRegistry: FeatureConfig[] = [
  {
    slug: "like",
    name: "Like",
    description:
      "Add like/unlike feature to any content with optimistic updates and real-time counts.",
    category: "engagement",
  },
  {
    slug: "bookmark",
    name: "Bookmark",
    description:
      "Let users save and organize content for later with collections support.",
    category: "engagement",
  },
];

export function getFeatureBySlug(slug: string): FeatureConfig | undefined {
  return featureRegistry.find((f) => f.slug === slug);
}

export function getFeaturesByCategory(category: string): FeatureConfig[] {
  return featureRegistry.filter((f) => f.category === category);
}

export function getAllCategories(): string[] {
  return [...new Set(featureRegistry.map((f) => f.category))];
}
