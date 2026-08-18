import { FeatureConfig } from "../types";

export const follow: FeatureConfig = {
  slug: "follow",
  name: "Follow",
  premium: false,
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
  shadcnComponents: ["button", "skeleton"],
  previewType: "inline",
  props: [
    {
      name: "targetUserId",
      type: "string",
      required: true,
      description: "ID of the user being followed.",
    },
    {
      name: "showCount",
      type: "boolean",
      required: false,
      default: "true",
      description: "Display follower count next to the button.",
    },
    {
      name: "className",
      type: "string",
      required: false,
      description: "Custom CSS classes for styling.",
    },
    {
      name: "onFollowChange",
      type: "(isFollowing: boolean) => void",
      required: false,
      description:
        "Callback fired with real server result on confirm only. Never fires on optimistic update or rollback.",
    },
  ],
  postInstall: [
    "Ensure DATABASE_URL is set in your .env file",
    "Replace the stub in lib/get-current-user.ts with your real auth provider",
    "Import: import { FollowButton } from '@/features/follow'",
    'Usage: <FollowButton targetUserId="user_xyz" />',
  ],
  envVars: [
    {
      key: "DATABASE_URL",
      description: "PostgreSQL connection string.",
      example: "postgresql://user:pass@localhost:5432/mydb",
      required: true,
    },
  ],
};
