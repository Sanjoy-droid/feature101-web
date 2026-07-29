import {
  Component,
  Mail,
  Workflow,
  Layers,
  Server,
  Database,
  Shield,
  Palette,
  Blocks,
  UserPlus,
  CreditCard,
  Bot,
  CalendarCheck,
} from "lucide-react";

export const anatomyLayers = [
  {
    icon: Component,
    label: "Component",
    description: "Ready-to-use React component",
    code: `<FollowButton\n  targetUserId=\n  "user_xyz"\n  showCount\n/>`,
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
    code: `"use server"\nasync function\ntoggleFollow(\n  targetUserId\n) { ... }`,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    glowShadow: "oklch(0.65 0.2 160 / 20%)",
    glowBorder: "oklch(0.65 0.2 160 / 36%)",
  },
  {
    icon: Database,
    label: "Prisma Model",
    description: "Prisma schema",
    code: `model Follow {\n  id String @id\n  followerId\n  String\n}`,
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
    label: "Prisma-powered",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    description:
      "PostgreSQL by default. Prisma's driver-adapter architecture means MySQL, SQLite, or any other supported database is a schema change away — not a rewrite.",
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
    icon: Mail,
    slug: "subscribe",
    label: "Subscribe",
    description:
      "Email capture form with confirmation email — newsletters, waitlists, footer signups.",
  },
  // {
  //   icon: ListTodo,
  //   slug: "tasks",
  //   label: "Tasks",
  //   description:
  //     "Full task CRUD with optimistic status toggling and list management.",
  // },
  {
    icon: CalendarCheck,
    slug: "booking",
    label: "Booking",
    description:
      "Calendar picker + booking list (upcoming + past), full-stack with Prisma.",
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
  { file: "index.ts", lines: 20 },
  { file: "follow.types.ts", lines: 25 },
  { file: "follow.actions.ts", lines: 120 },
  { file: "follow.hooks.tsx", lines: 100 },
  { file: "follow.store.ts", lines: 65 },
  { file: "FollowButton.tsx", lines: 50 },
  { file: "lib/get-current-user.ts", lines: 25 },
  { file: "lib/prisma.ts", lines: 10 },
  { file: "prisma.config.ts", lines: 10 },
  { file: "schema.prisma", lines: 20 },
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
    a: "Neither. feature101 is a registry of full-stack features, and the CLI is how you pull from it — copying code directly into your project, the same way shadcn/ui's CLI copies components. Nothing from feature101 itself becomes a dependency. That said, the generated code does use runtime packages like Zustand and Prisma, which get installed normally into your project.",
  },
  {
    q: "Can I modify the generated code?",
    a: "That's the whole point. Every file — component, hook, store, server action, Prisma model — lives inside your codebase. Edit freely. No abstraction layer to fight, no upstream breaking changes to worry about.",
  },
  {
    q: "What databases are supported?",
    a: "PostgreSQL out of the box — every primitive ships with the Postgres driver adapter configured. Prisma's schema supports MySQL, SQLite, MongoDB, and more, but switching means updating the schema provider and adapter yourself; it's a schema change, not a config toggle.",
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

export const howItWorksFeatures = [
  "follow",
  "tasks",
  "auth",
  "payments",
  "ai",
  "booking",
];
