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
    slug: "follow",
    name: "Follow",
    description: "Add follow/unfollow functionality to user profiles.",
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
