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

export interface FeatureConfig {
  slug: string;
  name: string;
  description: string;
  category: Category | string;
  dependencies?: string[];
  devDependencies?: string[];
  postInstall?: string[];
}

export interface FeatureFile {
  name: string;
  path: string;
  content: string;
}

export interface Feature extends FeatureConfig {
  files: FeatureFile[];
  readme: string;
  demoGif?: string;
}
