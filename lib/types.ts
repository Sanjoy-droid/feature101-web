export type Category =
  | "engagement"
  | "ecommerce"
  | "booking"
  | "productivity"
  | "messaging"
  | "video"
  | "universal";

export const categoryLabels: Record<Category, string> = {
  engagement: "Engagement",
  ecommerce: "Ecommerce",
  booking: "Booking",
  productivity: "Productivity",
  messaging: "Messaging",
  video: "Video",
  universal: "Universal",
};

export interface PropDefinition {
  name: string;
  type: string;
  required?: boolean;
  default?: string;
  description: string;
}

export interface FeatureConfig {
  slug: string;
  name: string;
  description: string;
  category: Category | string;
  premium?: boolean;
  dependencies: string[];
  devDependencies?: string[];
  installCommands?: {
    npm: string[];
    pnpm: string[];
    yarn: string[];
    bun: string[];
  };
  shadcnComponents?: string[];
  postInstall: string[];
  isNew?: boolean;
  popular?: boolean;
  props?: PropDefinition[];
  previewType?: "inline" | "live" | "none"; // default: 'none'
  envVars?: EnvVar[];
  descriptionLinks?: Record<string, string>; // { "Better Auth": "https://better-auth.com", "Zod": "https://zod.dev" }
  previewImage?: string | { light: string; dark: string }; // path under /public, e.g. "/previews/auth.png"
  notes?: string[];
}

export interface FeatureFile {
  name: string;
  path: string;
  content: string;
  encoding: "utf-8" | "base64" | "binary" | undefined;
}

export interface Feature extends FeatureConfig {
  files: FeatureFile[];
  readme: string;
  demoGif?: string;
}

// Add this to lib/types.ts alongside your existing types

export interface EnvVar {
  key: string; // "DATABASE_URL"
  description: string; // "PostgreSQL connection string"
  example?: string; // shown as greyed hint: postgresql://user:pass@localhost/db
  required?: boolean; // defaults to true
  link?: {
    label: string;
    href: string;
  };
}

// Then add to FeatureConfig:
// envVars?: EnvVar[];
