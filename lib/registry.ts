import { FeatureConfig } from "./types";

/**
 * Feature Registry
 * Single source of truth for all feature metadata.
 * Each entry maps to a folder in /content/features/[slug]/
 *
 * premium: false → free, no key needed
 * premium: true  → requires valid FEATURE101_KEY
 */
export const featureRegistry: FeatureConfig[] = [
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
  {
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
  },
  {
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
  },
  {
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
  },
  // {
  //   slug: "upload",
  //   name: "Upload",
  //   premium: true,
  //   description:
  //     "Drag-and-drop file uploads with per-user storage quotas, ownership-enforced access, and an asset library grid.",
  //   descriptionLinks: {
  //     UploadThing: "https://uploadthing.com",
  //   },
  //   category: "media",
  //   dependencies: [
  //     "@prisma/client",
  //     "@prisma/adapter-pg",
  //     "pg",
  //     "dotenv",
  //     "zustand",
  //     "uploadthing",
  //     "@uploadthing/react",
  //     "react-dropzone",
  //   ],
  //   devDependencies: ["prisma", "@types/pg"],
  //   shadcnComponents: ["button", "skeleton", "dialog"],
  //   previewType: "live",
  //   props: [
  //     {
  //       name: "maxFiles",
  //       type: "number",
  //       required: false,
  //       default: "10",
  //       description: "Max files accepted per drop/select in FileUploader.",
  //     },
  //     {
  //       name: "className",
  //       type: "string",
  //       required: false,
  //       description: "Custom CSS classes for FileUploader or AssetGrid.",
  //     },
  //     {
  //       name: "onUploadComplete",
  //       type: "(file: FileAsset) => void",
  //       required: false,
  //       description:
  //         "Callback fired with real server result once a file finishes uploading and is persisted. Never fires on optimistic add or rollback.",
  //     },
  //     {
  //       name: "emptyState",
  //       type: "ReactNode",
  //       required: false,
  //       description:
  //         "Custom empty state for AssetGrid when the user has no files.",
  //     },
  //   ],
  //   previewImage: {
  //     light: "/previews/upload-light.png",
  //     dark: "/previews/upload-dark.png",
  //   },
  //   postInstall: [
  //     "Ensure DATABASE_URL and UPLOADTHING_TOKEN are set in your .env file",
  //     "Replace the stub in lib/get-current-user.ts with your real auth provider",
  //     "Optionally set UPLOAD_MAX_BYTES_PER_USER to override the 100MB default quota",
  //     "Import: import { FileUploader, AssetGrid } from '@/features/upload'",
  //     "Usage: <FileUploader onUploadComplete={(file) => console.log(file)} /> and <AssetGrid />",
  //   ],
  //   envVars: [
  //     {
  //       key: "DATABASE_URL",
  //       description: "PostgreSQL connection string.",
  //       example: "postgresql://user:pass@localhost:5432/mydb",
  //       required: true,
  //     },
  //     {
  //       key: "UPLOADTHING_TOKEN",
  //       description: "UploadThing API token from your dashboard.",
  //       example: "sk_live_...",
  //       required: true,
  //     },
  //     {
  //       key: "UPLOAD_MAX_BYTES_PER_USER",
  //       description:
  //         "Optional per-user storage cap in bytes. Defaults to 100MB (104857600).",
  //       example: "104857600",
  //       required: false,
  //     },
  //   ],
  // },

  {
    slug: "booking",
    name: "Booking",
    isNew: false,
    description:
      "Drop-in slot booking system with calendar picker, server-enforced availability, conflict detection, and cancellation — pure Prisma and Server Actions, no external scheduling service.",
    descriptionLinks: {},
    category: "booking",
    dependencies: [
      "@prisma/client",
      "@prisma/adapter-pg",
      "pg",
      "dotenv",
      "zustand",
      "zod",
      "date-fns",
      "@date-fns/tz",
    ],
    devDependencies: ["prisma", "@types/pg"],
    shadcnComponents: [
      "calendar",
      "button",
      "badge",
      "card",
      "skeleton",
      "tabs",
    ],
    envVars: [
      {
        key: "DATABASE_URL",
        description: "PostgreSQL connection string.",
        example: "postgresql://user:pass@localhost:5432/mydb",
        required: true,
      },
    ],
    props: [
      {
        name: "resourceId",
        type: "string",
        required: true,
        description:
          "Opaque ID for the thing being booked — a userId, roomId, serviceId, or any stable string from your app.",
      },
      {
        name: "resourceName",
        type: "string",
        required: true,
        description: "Display name shown in the booking card header.",
      },
      {
        name: "availableFrom",
        type: "string",
        required: true,
        description:
          'Start of bookable window in "HH:mm" UTC format (e.g. "09:00"). Enforced server-side — not just a UI hint.',
      },
      {
        name: "availableTo",
        type: "string",
        required: true,
        description:
          'End of bookable window in "HH:mm" UTC format (e.g. "17:00"). Enforced server-side — not just a UI hint.',
      },
      {
        name: "slotDurationMinutes",
        type: "number",
        required: true,
        description:
          "Slot length in minutes (e.g. 30, 60). Server validates that booked slots match this duration exactly.",
      },
      {
        name: "onBookingConfirmed",
        type: "(booking: Booking) => void",
        required: false,
        description:
          "Callback fired with real server result on confirm only. Never fires optimistically.",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Custom CSS classes for the card wrapper (BookingWidget).",
      },
    ],
    previewImage: {
      light: "/previews/booking-light.png",
      dark: "/previews/booking-dark.png",
    },
    postInstall: [
      "Replace the stub in lib/get-current-user.ts with your real auth provider",
      "Import: import { BookingWidget, BookingList } from '@/features/booking'",
      "Visit /booking to see both components composed on a real page — delete app/booking/page.tsx once you're done evaluating",
      'Usage: <BookingWidget resourceId="room-42" resourceName="Conference Room" availableFrom="09:00" availableTo="17:00" slotDurationMinutes={60} />',
      "Usage: <BookingList onCancelConfirmed={(id) => console.log(id)} />",
    ],
    notes: [
      "availableFrom / availableTo are UTC — adjust generateSlots in BookingWidget.tsx if your app needs local timezone support",
      "resourceId is opaque — the primitive doesn't model what a resource is, pass any ID from your app",
      "BookingList also accepts className and onCancelConfirmed?: (bookingId: string) => void, fired on confirm only",
      "Visit /booking after install to see both components composed on a real page — delete app/booking/page.tsx once you're done evaluating",
    ],
  },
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
  {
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
  },
  {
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
  },
  {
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
      "Swap Groq for another provider (OpenAI, Gemini, etc.) by changing the model in app/api/ai/route.ts — one line",
      "drop <AskAI /> anywhere — most commonly app/layout.tsx",
    ],
  },
  // ──────────────────────────────────────────────────────
  // Add more futures below
  // ──────────────────────────────────────────────────────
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
