import { FeatureConfig } from "../types";

export const init: FeatureConfig = {
  slug: "init",
  name: "Init",
  premium: false,
  description:
    "Scaffold the shared Prisma, auth, and shadcn/ui infrastructure every feature101 primitive depends on.",
  category: "core",
  dependencies: [
    "@prisma/client",
    "@prisma/adapter-pg",
    "pg",
    "dotenv",
    "zustand",
  ],
  devDependencies: ["prisma", "@types/pg"],
  shadcnComponents: ["button", "skeleton"],
  previewType: "none",
  props: [],
  postInstall: [
    "Set DATABASE_URL in your .env file (see .env.example)",
    "Replace the stub in lib/get-current-user.ts with your real auth provider before deploying",
    "shadcn/ui is now initialized with Base UI + the Vega preset (Lucide icons, Inter font)",
    "To change your theme, run: npx shadcn@latest apply <code>",
    "Run `npx feature101@latest add <slug>` to start installing primitives",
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
