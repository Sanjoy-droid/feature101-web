import { FeatureConfig } from "../types";

export const auth: FeatureConfig = {
  slug: "auth",
  name: "Auth",
  premium: false,
  isNew: true,
  description:
    "Production-ready email/password auth. Login, signup, session management, and route protection — server and client — powered by Better Auth and Zod.",
  descriptionLinks: {
    "Better Auth": "https://www.better-auth.com",
    Zod: "https://zod.dev",
  },
  category: "universal",
  previewType: "live",
  dependencies: [
    "better-auth",
    "zod",
    "lucide-react",
    "@prisma/client",
    "@prisma/adapter-pg",
    "pg",
    "dotenv",
  ],
  devDependencies: ["prisma", "@types/pg"],
  installCommands: {
    npm: ["npx auth@latest generate -y"],
    pnpm: ["pnpm dlx auth@latest generate -y"],
    yarn: ["yarn dlx auth@latest generate -y"],
    bun: ["bun x auth@latest generate -y"],
  },
  shadcnComponents: ["button", "card", "input", "field", "badge"],
  postInstall: [
    "/dashboard is protected via proxy & requireSession() — visit it logged out to see the redirect",
    "/login and /signup pages are ready to use out of the box",
    "Delete app/dashboard/page.tsx when done — it's a live demo of all auth patterns",
    "Optional: uncomment socialProviders in lib/auth.ts and add GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET for OAuth",
  ],
  envVars: [
    {
      key: "DATABASE_URL",
      description: "PostgreSQL connection string.",
      example: "postgresql://user:pass@localhost:5432/mydb",
      required: true,
    },
    {
      key: "BETTER_AUTH_SECRET",
      description: "Random secret for signing sessions. ",
      link: {
        label: "Generate one here  →",
        href: "https://better-auth.com/docs/installation#set-environment-variables",
      },
      required: true,
    },
    {
      key: "BETTER_AUTH_URL",
      description: "Your app's public URL.",
      example: "http://localhost:3000",
      required: true,
    },
  ],
  previewImage: {
    light: "/previews/auth-light1.png",
    dark: "/previews/auth-dark1.png",
  },
  notes: [
    "/login and /signup pages are ready to use out of the box",
    "/dashboard is protected via proxy & requireSession() — visit it logged out to see the redirect",
  ],
};
