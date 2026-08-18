import { FeatureConfig } from "../types";

export const payments: FeatureConfig = {
  slug: "payments",
  name: "Payments",
  description:
    "Drop-in pricing page with checkout, subscription management and webhook-synced state — powered by Dodo Payments and Zod. Configure your plans and ship.",
  descriptionLinks: {
    "Dodo Payments": "https://dodopayments.com",
    Zod: "https://zod.dev",
  },
  category: "payments",
  isNew: true,
  dependencies: [
    "@dodopayments/nextjs",
    "dodopayments",
    "@prisma/client",
    "@prisma/adapter-pg",
    "pg",
    "dotenv",
    "zustand",
    "zod",
  ],
  devDependencies: ["prisma", "@types/pg"],
  shadcnComponents: ["button", "badge", "skeleton", "card"],
  previewType: "live",
  postInstall: [
    "Set DODO_PAYMENTS_API_KEY, DODO_PAYMENTS_WEBHOOK_KEY, DODO_PAYMENTS_RETURN_URL and DODO_PAYMENTS_ENVIRONMENT in your .env",
    "Replace the stub in lib/get-current-user.ts with your real auth provider",
    "Fill in your Dodo product IDs in features/payments/payment.config.ts",
    "Register your webhook in the Dodo dashboard: POST /api/webhook/dodo-payments",
    "For local testing: run ngrok http 3000 and register https://<ngrok-id>.ngrok-free.app/api/webhook/dodo-payments as your webhook URL in the Dodo dashboard",
    "Visit /pricing to see your plans and test a checkout flow end to end",
  ],
  envVars: [
    {
      key: "DATABASE_URL",
      description: "PostgreSQL connection string.",
      example: "postgresql://user:pass@localhost:5432/mydb",
      required: true,
    },
    {
      key: "DODO_PAYMENTS_API_KEY",
      description: "Dodo API key.",
      link: {
        label: "Get it from your Dodo dashboard →",
        href: "https://app.dodopayments.com/developer/api-keys",
      },
      required: true,
    },
    {
      key: "DODO_PAYMENTS_WEBHOOK_KEY",
      description: "Webhook signing secret.",
      link: {
        label: "Set up your webhook →",
        href: "https://app.dodopayments.com/developer/webhooks",
      },
      required: true,
    },
    {
      key: "DODO_PAYMENTS_RETURN_URL",
      description: "Post-checkout redirect URL.",
      example: "http://localhost:3000/checkout/success",
      required: true,
    },
    {
      key: "DODO_PAYMENTS_ENVIRONMENT",
      description: "test_mode or live_mode.",
      example: "test_mode",
      required: true,
    },
  ],
  previewImage: {
    light: "/previews/payments-light.png",
    dark: "/previews/payments-dark.png",
  },
  notes: [
    "Visit /pricing to see the checkout flow, pricing page, and webhook handler in action",
    "Fill in your product IDs in features/payments/payment.config.ts",
    "Register your products & webhook in the Dodo dashboard pointing to POST /api/webhook/dodo-payments",
  ],
};
