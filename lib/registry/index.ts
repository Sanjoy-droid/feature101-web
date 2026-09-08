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
  subscribe,
  upload,
  booking,
  auth,
  payments,
  ai,
  //products,

  // {
  //   slug: "bookmark",
  //   name: "Bookmark",
  //   premium: true,
  //   description:
  //     "Add bookmark/save functionality to any content. Users can save items to their personal collection.",
  //   category: "engagement",
  //   dependencies: [
  //     "@prisma/client",
  //     "@prisma/adapter-pg",
  //     "pg",
  //     "dotenv",
  //     "zustand",
  //     "lucide-react",
  //   ],
  //   devDependencies: ["prisma", "@types/pg"],
  //   props: [
  //     {
  //       name: "userId",
  //       type: "string",
  //       required: true,
  //       description: "ID of the user bookmarking the content.",
  //     },
  //     {
  //       name: "targetId",
  //       type: "string",
  //       required: true,
  //       description: "Unique ID of the content being bookmarked.",
  //     },
  //     {
  //       name: "targetType",
  //       type: '"post" | "article" | "video" | "product" | "repo"',
  //       required: true,
  //       description: "Type of content being bookmarked.",
  //     },
  //     {
  //       name: "initialBookmarked",
  //       type: "boolean",
  //       required: false,
  //       default: "false",
  //       description: "Start as already bookmarked.",
  //     },
  //     {
  //       name: "className",
  //       type: "string",
  //       required: false,
  //       description: "Custom CSS classes for styling.",
  //     },
  //   ],
  //   postInstall: [
  //     "Ensure DATABASE_URL is set in your .env file",
  //     "Import: import { BookmarkButton } from '@/features/bookmark'",
  //     'Usage: <BookmarkButton userId="user_123" targetId="post_456" targetType="post" />',
  //   ],
  // },

  // {
  //   slug: "like",
  //   name: "Like",
  //   premium: false,
  //   description:
  //     "Add like/unlike feature to any content with optimistic updates and real-time counts.",
  //   category: "engagement",
  //   dependencies: [
  //     "@prisma/client",
  //     "@prisma/adapter-pg",
  //     "pg",
  //     "dotenv",
  //     "zustand",
  //     "lucide-react",
  //   ],
  //   devDependencies: ["prisma", "@types/pg"],
  //   shadcnComponents: ["skeleton"],
  //   props: [
  //     {
  //       name: "targetId",
  //       type: "string",
  //       required: true,
  //       description: "Unique ID of the content being liked.",
  //     },
  //     {
  //       name: "targetType",
  //       type: '"post" | "comment" | "video" | "photo" | "product" | "review"',
  //       required: true,
  //       description: "Type of content being liked.",
  //     },
  //     {
  //       name: "showCount",
  //       type: "boolean",
  //       required: false,
  //       default: "true",
  //       description: "Display like count next to the button.",
  //     },
  //     {
  //       name: "className",
  //       type: "string",
  //       required: false,
  //       description: "Custom CSS classes for styling.",
  //     },
  //     {
  //       name: "onLikeChange",
  //       type: "(isLiked: boolean, count: number) => void",
  //       required: false,
  //       description:
  //         "Callback fired with real server result after a successful toggle. Never fires on optimistic update or rollback.",
  //     },
  //   ],
  //   postInstall: [
  //     "Ensure DATABASE_URL is set in your .env file",
  //     "Replace the stub in lib/get-current-user.ts with your real auth provider",
  //     "Import: import { LikeButton } from '@/features/like'",
  //     'Usage: <LikeButton targetId="post_789" targetType="post" />',
  //   ],
  //   envVars: [
  //     {
  //       key: "DATABASE_URL",
  //       description: "PostgreSQL connection string.",
  //       example: "postgresql://user:pass@localhost:5432/mydb",
  //       required: true,
  //     },
  //   ],
  // },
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
