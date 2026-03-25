import { FeatureConfig } from "./types";

/**
 * Feature Registry
 * Single source of truth for all feature metadata.
 * Each entry maps to a folder in /content/features/[slug]/
 */
export const featureRegistry: FeatureConfig[] = [
  {
    slug: "like",
    name: "Like",
    description:
      "Add like/unlike feature to any content with optimistic updates and real-time counts.",
    category: "engagement",
    dependencies: [
      "@prisma/client",
      "@prisma/adapter-pg",
      "pg",
      "dotenv",
      "zustand",
      "lucide-react",
    ],
    devDependencies: ["prisma", "@types/pg"],
    props: [
      {
        name: "userId",
        type: "string",
        required: true,
        description: "The ID of the current user performing the action.",
      },
      {
        name: "targetId",
        type: "string",
        required: true,
        description: "The ID of the content being liked (post, comment, etc.).",
      },
      {
        name: "targetType",
        type: "string",
        required: true,
        description:
          'The type of content being liked (e.g. "post", "comment").',
      },
      {
        name: "showCount",
        type: "boolean",
        default: "true",
        description: "Whether to display the like count next to the button.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional CSS classes for the button wrapper.",
      },
    ],
    postInstall: [
      "Ensure DATABASE_URL is set in your .env file",
      "Import: import { LikeButton } from '@/features/like'",
      'Usage: <LikeButton userId="user_123" targetId="post_xyz" targetType="post" />',
    ],
  },
  {
    slug: "follow",
    name: "Follow",
    description: "Add follow/unfollow functionality to user profiles.",
    category: "engagement",
    dependencies: [
      "@prisma/client",
      "@prisma/adapter-pg",
      "pg",
      "dotenv",
      "zustand",
    ],
    devDependencies: ["prisma", "@types/pg"],
    shadcnComponents: ["button"],
    props: [
      {
        name: "followerId",
        type: "string",
        required: true,
        description: "The ID of the user who is following.",
      },
      {
        name: "followingId",
        type: "string",
        required: true,
        description: "The ID of the user being followed.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional CSS classes for the button.",
      },
    ],
    postInstall: [
      "Ensure DATABASE_URL is set in your .env file",
      "Import: import { FollowButton } from '@/features/follow'",
      'Usage: <FollowButton currentUserId="user_123" targetUserId="user_xyz" />',
    ],
  },
  // {
  //   slug: "counter",
  //   name: "Counter",
  //   description: "Add counter functionality to your app.",
  //   category: "engagement",
  //   isNew: true,
  //   props: [
  //     {
  //       name: "counterId",
  //       type: "string",
  //       required: true,
  //       description: "Unique identifier for this counter instance.",
  //     },
  //     {
  //       name: "initialCount",
  //       type: "number",
  //       default: "0",
  //       description: "The starting count value.",
  //     },
  //   ],
  //   dependencies: [
  //     "@prisma/client",
  //     "@prisma/adapter-pg",
  //     "pg",
  //     "dotenv",
  //     "zustand",
  //     "lucide-react",
  //   ],
  //   devDependencies: ["prisma", "@types/pg"],
  //   postInstall: [
  //     "Ensure DATABASE_URL is set in your .env file",
  //     "Import: import { CounterButton } from '@/features/counter'",
  //     'Usage: <CounterButton counterId="product" />',
  //   ],
  // },
];

/**
 * Group features by category — used by sidebar and features page.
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
