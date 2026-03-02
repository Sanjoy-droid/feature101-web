export interface FeatureFile {
  name: string;
  path: string;
  content: string;
}

export interface Feature {
  slug: string;
  name: string;
  description: string;
  category: Category;
  files: FeatureFile[];
  readme: string;
  demoGif?: string;
}

export interface FeatureConfig {
  slug: string;
  name: string;
  description: string;
  category: Category;
}

export type Category = 
  | "engagement"
  | "auth"
  | "content"
  | "social"
  | "commerce"
  | "notifications"
  | "analytics";

export const categoryLabels: Record<Category, string> = {
  engagement: "Engagement",
  auth: "Authentication",
  content: "Content",
  social: "Social",
  commerce: "Commerce",
  notifications: "Notifications",
  analytics: "Analytics",
};
