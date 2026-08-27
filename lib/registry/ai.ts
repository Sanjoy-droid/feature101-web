import { FeatureConfig } from "../types";

export const ai: FeatureConfig = {
  slug: "ai",
  name: "AI Assistant",
  isNew: true,
  description:
    "Self-hosted floating AI chat widget with streaming responses and persisted conversation history. Powered by Groq and the Vercel AI SDK — zero paid runtime dependency.",
  descriptionLinks: {
    "Vercel AI SDK": "https://ai-sdk.dev",
    Groq: "https://groq.com",
    "AI Elements": "https://elements.ai-sdk.dev",
  },
  category: "ai",
  dependencies: [
    "ai",
    "@ai-sdk/react",
    "@ai-sdk/groq",
    "@prisma/client",
    "@prisma/adapter-pg",
    "pg",
    "dotenv",
    "zustand",
    "zod",
  ],
  devDependencies: ["prisma", "@types/pg"],
  shadcnComponents: [
    "button",
    "textarea",
    "skeleton",
    "badge",
    "card",
    "@ai-elements/conversation",
    "@ai-elements/message",
    "@ai-elements/shimmer",
  ],
  previewType: "live",
  props: [
    {
      name: "className",
      type: "string",
      required: false,
      description: "Custom CSS classes for the widget container.",
    },
  ],
  envVars: [
    {
      key: "DATABASE_URL",
      description: "PostgreSQL connection string.",
      example: "postgresql://user:pass@localhost:5432/mydb",
      required: true,
    },
    {
      key: "GROQ_API_KEY",
      description: "Groq API key for LLM inference.",
      link: {
        label: "Get a free key →",
        href: "https://console.groq.com/keys",
      },
      required: true,
    },
    {
      key: "AI_SYSTEM_PROMPT",
      description: "System prompt shaping the assistant's behavior.",
      example: "You are a helpful assistant for [AppName]...",
      required: true,
    },
  ],
  previewImage: {
    light: "/previews/ai-light.png",
    dark: "/previews/ai-dark1.png",
  },
  postInstall: [
    "Visit /ai to see the floating widget and live store state in action",
    "Ensure DATABASE_URL is set in your .env file",
    "Set GROQ_API_KEY in your .env — get a free key at console.groq.com",
    "Set AI_SYSTEM_PROMPT to customize the assistant's behavior",
    "Replace the stub in lib/get-current-user.ts with your real auth provider",
    "Import: import { AskAI } from '@/features/ai'",
    "Usage: <AskAI />",
    "drop <AskAI /> anywhere — server or client component, most commonly app/layout.tsx",
  ],
  notes: [
    "Visit /ai to see the floating widget and live store state in action",
    "Swap Groq for another provider (OpenAI, Gemini, etc.) or model by changing AI_MODEL in features/ai/ai.constants.ts — one line",
    "drop <AskAI /> anywhere — most commonly app/layout.tsx",
  ],
};
