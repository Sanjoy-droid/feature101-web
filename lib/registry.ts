import { FeatureConfig, Category } from "./types";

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

/**
 * Group features by category — shared utility used by sidebar and features page.
 */
export function groupFeaturesByCategory(): Record<string, FeatureConfig[]> {
  return featureRegistry.reduce(
    (acc, feature) => {
      const category = feature.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(feature);
      return acc;
    },
    {} as Record<string, FeatureConfig[]>,
  );
}

export function getFeatureBySlug(slug: string): FeatureConfig | undefined {
  return featureRegistry.find((f) => f.slug === slug);
}
