import {
  Component,
  Workflow,
  Layers,
  Server,
  Database,
  Shield,
  Palette,
  Blocks,
  UserPlus,
  ListTodo,
  CreditCard,
  Bot,
  CalendarCheck,
} from "lucide-react";

export const anatomyLayers = [
  {
    icon: Component,
    label: "Component",
    description: "Ready-to-use React component",
    code: `<FollowButton\n  targetUserId="user_xyz"\n  showCount\n/>`,
    color: "text-pink-500",
    bg: "bg-pink-500/10",
    glowShadow: "oklch(0.65 0.2 340 / 20%)",
    glowBorder: "oklch(0.65 0.2 340 / 36%)",
  },
  {
    icon: Workflow,
    label: "Hook",
    description: "Optimistic update logic",
    code: `const { isFollowing, followerCount,\n  toggle } = useFollow(...)`,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    glowShadow: "oklch(0.6 0.22 250 / 20%)",
    glowBorder: "oklch(0.6 0.22 250 / 36%)",
  },
  {
    icon: Layers,
    label: "Zustand Store",
    description: "Client-side state management",
    code: `create<FollowState>((set) => ({\n  toggle: async () => ...\n}))`,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    glowShadow: "oklch(0.72 0.18 80 / 20%)",
    glowBorder: "oklch(0.72 0.18 80 / 36%)",
  },
  {
    icon: Server,
    label: "Server Action",
    description: '"use server" mutations',
    code: `"use server"\nasync function toggleFollow(\n  targetUserId) { ... }`,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    glowShadow: "oklch(0.65 0.2 160 / 20%)",
    glowBorder: "oklch(0.65 0.2 160 / 36%)",
  },
  {
    icon: Database,
    label: "Prisma Model",
    description: "Prisma schema",
    code: `model Follow {\n  id         String @id\n  followerId String\n}`,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    glowShadow: "oklch(0.6 0.22 310 / 20%)",
    glowBorder: "oklch(0.6 0.22 310 / 36%)",
  },
];

export const differentiators = [
  {
    icon: Shield,
    label: "You own every line",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    description:
      "Code is copied directly into your project. No black-box dependencies, no hidden runtime, no version surprises.",
  },
  {
    icon: Palette,
    label: "shadcn/ui native",
    color: "text-pink-500",
    bg: "bg-pink-500/10",
    description:
      "Features are built on shadcn/ui components and the CLI installs them for you. Polished UI with zero extra setup.",
  },
  {
    icon: Database,
    label: "DB-agnostic",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    description:
      "Prisma handles the ORM layer. Use PostgreSQL, MySQL, SQLite, or any other Prisma-supported database.",
  },
  {
    icon: Blocks,
    label: "Zero magic",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    description:
      "No hidden abstractions. Every line that runs is a line you can read. Customize, delete, or rewrite anything.",
  },
];

// Flat registry of live features — no category grouping, no "coming soon" placeholders.
export const liveFeatures = [
  {
    icon: UserPlus,
    slug: "follow",
    label: "Follow",
    description:
      "Follow/unfollow users with optimistic updates and follower count display.",
  },
  {
    icon: ListTodo,
    slug: "tasks",
    label: "Tasks",
    description:
      "Full task CRUD with optimistic status toggling and list management.",
  },
  {
    icon: Shield,
    slug: "auth",
    label: "Auth",
    description:
      "Better Auth + Zod + Prisma integration with session management.",
  },
  {
    icon: CreditCard,
    slug: "payments",
    label: "Payments",
    description: "Dodo Payments + Zod + Prisma integration.",
  },
  {
    icon: Bot,
    slug: "ai",
    label: "AI",
    description: "Groq + Vercel AI SDK + Prisma integration.",
  },
  {
    icon: CalendarCheck,
    slug: "booking",
    label: "Booking",
    description:
      "Calendar picker + booking list (upcoming + past), full-stack with Prisma.",
  },
];

export const heroLiveSlugs = [
  "follow",
  "tasks",
  "auth",
  "payments",
  "ai",
  "booking",
];

export const manualSteps = [
  { file: "follow.types.ts", lines: 20 },
  { file: "follow.actions.ts", lines: 45 },
  { file: "follow.hooks.tsx", lines: 50 },
  { file: "follow.store.ts", lines: 35 },
  { file: "FollowButton.tsx", lines: 55 },
  { file: "lib/get-current-user.ts", lines: 15 },
  { file: "lib/prisma.ts", lines: 15 },
  { file: "schema.prisma", lines: 10 },
];

export const shadcnComponentsList = [
  "button",
  "badge",
  "avatar",
  "dialog",
  "dropdown-menu",
  "tabs",
  "card",
  "skeleton",
];

export const faqs = [
  {
    q: "Is feature101 a library or a runtime dependency?",
    a: "Neither. feature101 is a CLI that copies code directly into your project — just like shadcn/ui does for components. Once added, feature101 has zero runtime footprint. You own the files; you depend on nothing.",
  },
  {
    q: "Can I modify the generated code?",
    a: "That's the whole point. Every file — component, hook, store, server action, Prisma model — lives inside your codebase. Edit freely. No abstraction layer to fight, no upstream breaking changes to worry about.",
  },
  {
    q: "What databases are supported?",
    a: "Any database Prisma supports: PostgreSQL, MySQL, SQLite, MongoDB, CockroachDB, and more. Bring your own database, set DATABASE_URL in your .env, and the feature works.",
  },
  {
    q: "Does it work with an existing Prisma schema?",
    a: "Yes. The CLI intelligently merges only the feature's model block into your existing prisma/schema.prisma — it won't overwrite or delete anything already there.",
  },
  {
    q: "Do I need shadcn/ui already installed?",
    a: "No. The CLI detects which shadcn/ui components each feature needs and runs npx shadcn@latest add automatically during install. It handles everything for you.",
  },
  {
    q: "What Next.js version is required?",
    a: "Next.js 14+ with App Router. Generated features use Server Actions and App Router file conventions — both are required.",
  },
];

export const statsStrip = [
  { before: "10 files", after: "1 command", label: "complete vertical slice" },
  { before: "~500 lines", after: "30 seconds", label: "from zero to working" },
  { before: "~2 hours", after: "you own it", label: "of boilerplate, gone" },
  { before: "0 runtime", after: "zero deps", label: "nothing added to bundle" },
];

export const marqueeFeatures = [
  "follow",
  "tasks",
  "auth",
  "payments",
  "ai",
  "booking",
  "comment",
  "feed",
  "notifications",
  "post-create",
  "cart",
  "checkout",
  "product-list",
  "order-history",
  "product-detail",
  "send-message",
  "typing-indicator",
  "mark-read",
  "message-list",
  "drag-drop",
  "filter",
  "assign-user",
  "task-update",
  "availability",
  "booking-create",
  "date-select",
  "booking-cancel",
  "video-play",
  "watchlist",
  "watch-history",
  "video-list",
  "search",
  "upload-file",
  "pagination",
  "sort",
];

export const howItWorksFeatures = [
  "follow",
  "tasks",
  "auth",
  "payments",
  "ai",
  "booking",
];
