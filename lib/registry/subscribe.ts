import { FeatureConfig } from "../types";

export const subscribe: FeatureConfig = {
  slug: "subscribe",
  name: "Subscribe",
  premium: false,
  description:
    "Email capture form with confirmation email — newsletters, waitlists, footer signups. Powered by Resend and React Email.",
  descriptionLinks: {
    Resend: "https://resend.com",
    "React Email": "https://react.email",
  },
  category: "engagement",
  dependencies: [
    "@prisma/client",
    "@prisma/adapter-pg",
    "pg",
    "dotenv",
    "zustand",
    "zod",
    "resend",
    "react-email",
  ],
  devDependencies: ["prisma", "@types/pg"],
  shadcnComponents: ["input", "button"],
  previewType: "live",
  props: [
    {
      name: "title",
      type: "string",
      required: false,
      default: '"Subscribe to our newsletter"',
      description: "Heading text.",
    },
    {
      name: "description",
      type: "string",
      required: false,
      default: '"Get updates delivered straight to your inbox."',
      description: "Subtext under the heading.",
    },
    {
      name: "className",
      type: "string",
      required: false,
      description: "Custom CSS classes.",
    },
    {
      name: "onSubscribed",
      type: "(email: string, result?: SubscribeResult) => void",
      required: false,
      description:
        "Callback fired with the email and full server result on confirmed success only.",
    },
  ],
  postInstall: [
    "Import: import { SubscribeForm } from '@/features/subscribe'",
    "Usage: <SubscribeForm />",
  ],
  envVars: [
    {
      key: "DATABASE_URL",
      description: "PostgreSQL connection string.",
      example: "postgresql://user:pass@localhost:5432/mydb",
      required: true,
    },
    {
      key: "RESEND_API_KEY",
      description: "Resend API key for sending the confirmation email.",
      example: "re_xxxxxxxxxx",
      required: true,
    },
    {
      key: "SUBSCRIBE_FROM_EMAIL",
      description:
        "Sender address for confirmation emails. Falls back to onboarding@resend.dev if unset — replace before production.",
      example: "hello@yourdomain.com",
      required: false,
    },
  ],
  previewImage: {
    light: "/previews/sub-light.png",
    dark: "/previews/sub-dark.png",
  },
};
