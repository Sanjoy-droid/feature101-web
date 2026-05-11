/**
 * page.tsx — feature101 homepage (FINAL PRO v4)
 *
 * Fixes vs v3:
 *  ✓ No ScrollProgress import (was causing build error)
 *  ✓ FAQ uses shadcn <Accordion> (run: npx shadcn@latest add accordion)
 *  ✓ All // comments in JSX children wrapped in {" "} expressions
 *
 * Full section order:
 *  1.  Hero             — 2-col lg+ (text+terminal left │ FeaturePreview right)
 *  2.  Feature Marquee  — infinite CSS ticker
 *  3.  Stats Strip      — before→after with shimmer
 *  4.  Anatomy          — 5-card vertical slice, per-color glow
 *  5.  Ships With       — 8-item checklist
 *  6.  Before / After   — panels comparison
 *  7.  Differentiators  — 4-pillar philosophy
 *  8.  Roadmap          — category grid with animated border on available
 *  9.  How It Works     — 3-step with gradient connector
 * 10.  shadcn Callout   — polished UI callout
 * 11.  FAQ              — shadcn Accordion
 * 12.  CTA              — glow backdrop + grain + CopyCommand
 */

import Link from "next/link";
import {
  ArrowRight,
  Terminal,
  Package,
  Zap,
  Code2,
  Layers,
  Server,
  Database,
  Component,
  Workflow,
  Heart,
  ShoppingCart,
  CalendarCheck,
  ListTodo,
  MessageCircle,
  Play,
  Settings,
  FileCode,
  Clock,
  CheckCircle2,
  ChevronRight,
  BookOpen,
  Shield,
  Palette,
  Blocks,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/code-block";
import { TerminalDemo } from "@/components/terminal-demo";
import { Badge } from "@/components/ui/badge";
import { AnimateIn } from "@/components/animate-in";
import { FeaturePreview, CopyCommand } from "@/components/feature-preview";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/* ─────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────── */

const anatomyLayers = [
  {
    icon: Component,
    label: "Component",
    description: "Ready-to-use React component",
    code: `<LikeButton\n  userId="user_123"\n  targetId="post_123"\n/>`,
    color: "text-pink-500",
    bg: "bg-pink-500/10",
    glowShadow: "oklch(0.65 0.2 340 / 20%)",
    glowBorder: "oklch(0.65 0.2 340 / 36%)",
  },
  {
    icon: Workflow,
    label: "Hook",
    description: "Optimistic update logic",
    code: `const { isLiked, count,\n  toggle } = useLike(...)`,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    glowShadow: "oklch(0.6 0.22 250 / 20%)",
    glowBorder: "oklch(0.6 0.22 250 / 36%)",
  },
  {
    icon: Layers,
    label: "Zustand Store",
    description: "Client-side state management",
    code: `create<LikeState>((set) => ({\n  toggle: async () => ...\n}))`,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    glowShadow: "oklch(0.72 0.18 80 / 20%)",
    glowBorder: "oklch(0.72 0.18 80 / 36%)",
  },
  {
    icon: Server,
    label: "Server Action",
    description: '"use server" mutations',
    code: `"use server"\nasync function toggleLike(\n  userId, targetId) { ... }`,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    glowShadow: "oklch(0.65 0.2 160 / 20%)",
    glowBorder: "oklch(0.65 0.2 160 / 36%)",
  },
  {
    icon: Database,
    label: "Prisma Model",
    description: "Prisma schema",
    code: `model Like {\n  id     String @id\n  userId String\n}`,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    glowShadow: "oklch(0.6 0.22 310 / 20%)",
    glowBorder: "oklch(0.6 0.22 310 / 36%)",
  },
];

const shipsWithItems = [
  {
    icon: Component,
    label: "React Component",
    desc: "shadcn/ui powered, drop-in ready",
    color: "text-pink-500",
    bg: "bg-pink-500/10",
  },
  {
    icon: Workflow,
    label: "Custom Hook",
    desc: "Optimistic updates out of the box",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: Layers,
    label: "Zustand Store",
    desc: "Client-side state, no boilerplate",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    icon: Server,
    label: "Server Action",
    desc: "Next.js 14+ App Router native",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Database,
    label: "Prisma Model",
    desc: "Merged into your existing schema",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    icon: FileCode,
    label: "TypeScript Types",
    desc: "Fully typed, end to end",
    color: "text-sky-500",
    bg: "bg-sky-500/10",
  },
  {
    icon: Package,
    label: "Auto Dependencies",
    desc: "npm + shadcn installs itself",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
  {
    icon: BookOpen,
    label: "README Docs",
    desc: "Usage, props, and examples",
    color: "text-rose-500",
    bg: "bg-rose-500/10",
  },
];

const differentiators = [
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

const categories = [
  {
    icon: Heart,
    label: "Social",
    slug: "engagement",
    available: 2,
    href: "/docs/features",
    features: [
      "like",
      "follow",
      "post-create",
      "comment",
      "feed",
      "notifications",
    ],
  },
  {
    icon: ShoppingCart,
    label: "Ecommerce",
    slug: "ecommerce",
    available: 0,
    href: null,
    features: [
      "product-list",
      "product-detail",
      "cart",
      "checkout",
      "order-history",
    ],
  },
  {
    icon: CalendarCheck,
    label: "Booking",
    slug: "booking",
    available: 0,
    href: null,
    features: [
      "availability",
      "date-select",
      "booking-create",
      "booking-cancel",
    ],
  },
  {
    icon: ListTodo,
    label: "Productivity",
    slug: "productivity",
    available: 0,
    href: null,
    features: [
      "task-create",
      "task-update",
      "drag-drop",
      "filter",
      "assign-user",
    ],
  },
  {
    icon: MessageCircle,
    label: "Messaging",
    slug: "messaging",
    available: 0,
    href: null,
    features: ["send-message", "message-list", "mark-read", "typing-indicator"],
  },
  {
    icon: Play,
    label: "Video",
    slug: "video",
    available: 0,
    href: null,
    features: ["video-list", "video-play", "watchlist", "watch-history"],
  },
  {
    icon: Settings,
    label: "Universal",
    slug: "universal",
    available: 0,
    href: null,
    features: ["upload-file", "search", "pagination", "filter", "sort"],
  },
];

const manualSteps = [
  { file: "like.types.ts", lines: 25 },
  { file: "like.model.ts", lines: 30 },
  { file: "like.actions.ts", lines: 45 },
  { file: "like.store.ts", lines: 40 },
  { file: "like.hooks.ts", lines: 35 },
  { file: "LikeButton.tsx", lines: 50 },
  { file: "lib/prisma.ts", lines: 15 },
  { file: "schema.prisma", lines: 10 },
];

const shadcnComponents = [
  "button",
  "badge",
  "avatar",
  "dialog",
  "dropdown-menu",
  "tabs",
  "card",
  "skeleton",
];

const faqs = [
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

const statsStrip = [
  { before: "8 files", after: "1 command", label: "complete vertical slice" },
  { before: "~250 lines", after: "30 seconds", label: "from zero to working" },
  { before: "~2 hours", after: "you own it", label: "of boilerplate, gone" },
  { before: "0 runtime", after: "zero deps", label: "nothing added to bundle" },
];

const marqueeFeatures = [
  "like",
  "follow",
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
  "task-create",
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

/* ─────────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────────── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-brand sm:text-sm">
      <span className="h-px w-4 bg-brand/50 rounded-full" />
      {children}
      <span className="h-px w-4 bg-brand/50 rounded-full" />
    </p>
  );
}

/* ─────────────────────────────────────────────────
   PAGE
───────────────────────────────────────────────── */
export default function Home() {
  const totalLines = manualSteps.reduce((sum, s) => sum + s.lines, 0);
  const orphanedLast = categories.length % 3 === 1;

  return (
    <div className="flex min-h-screen flex-col">
      <main id="main-content" className="flex-1">
        {/* ══════════════════════════════════════
            §1  HERO
        ══════════════════════════════════════ */}
        <section className="relative -mt-14 overflow-hidden border-b border-border/50">
          <div className="dot-grid absolute inset-0" />
          <div className="hero-glow absolute inset-0" />
          <div className="hero-vignette absolute inset-0" />
          <div className="hero-orb hero-orb-1" aria-hidden="true" />
          <div className="hero-orb hero-orb-2" aria-hidden="true" />
          <div className="hero-orb hero-orb-3" aria-hidden="true" />

          <div className="relative container pb-10 pt-[calc(2.5rem+3.5rem)] md:pb-14 md:pt-[calc(4.5rem+3.5rem)]">
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_420px] lg:gap-14 xl:grid-cols-[1fr_460px]">
              {/* Left col */}
              <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left">
                <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-[oklch(0.6_0.15_265/35%)] bg-[oklch(0.6_0.15_265/10%)] px-3.5 py-1.5 text-xs text-primary backdrop-blur-sm shadow-[0_0_12px_-3px_oklch(0.6_0.15_265/20%)] sm:text-sm">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                  <span className="font-medium tracking-tight">
                    Not UI components — full-stack features
                  </span>
                </div>

                <div className="animate-fade-in-up-delay-1 flex flex-col gap-3">
                  <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-[3.5rem] lg:leading-[1.07]">
                    <span className="block">Full-stack features.</span>
                    <span className="hero-gradient-text">
                      Copy. Paste. Ship.
                    </span>
                  </h1>
                  <p className="max-w-[500px] text-base text-muted-foreground sm:text-lg">
                    Drop complete features into your{" "}
                    <a
                      href="https://nextjs.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 underline-offset-2 hover:underline"
                    >
                      Next.js
                    </a>{" "}
                    app with one command. You own every line.
                  </p>
                </div>

                <div className="animate-fade-in-up-delay-2 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row lg:items-start">
                  <Button
                    asChild
                    size="lg"
                    className="group glow-button w-full h-11 px-7 text-sm font-bold tracking-tight sm:w-auto sm:h-12 sm:px-9 sm:text-base bg-primary text-primary-foreground shadow-[0_0_12px_-4px_oklch(0.6_0.15_265/35%)] hover:brightness-110 hover:-translate-y-px active:translate-y-0 transition-all duration-150"
                  >
                    <Link href="/docs/getting-started">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="lg"
                    asChild
                    className="group w-full h-11 px-7 text-sm font-semibold sm:w-auto sm:h-12 sm:px-9 sm:text-base border border-[oklch(0.6_0.15_265/30%)] bg-[oklch(0.6_0.15_265/6%)] text-foreground hover:border-[oklch(0.6_0.15_265/55%)] hover:bg-[oklch(0.6_0.15_265/12%)] hover:-translate-y-px active:translate-y-0 transition-all duration-150"
                  >
                    <Link href="/docs/features">
                      Browse Features
                      <ChevronRight className="h-4 w-4 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </Link>
                  </Button>
                </div>

                <div className="animate-fade-in-up-delay-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground/50 sm:text-xs lg:justify-start">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500/80" />
                    </span>
                    2 features live
                  </span>
                  <span className="opacity-40">·</span>
                  <span>Next.js · Prisma · Zustand</span>
                  <span className="opacity-40">·</span>
                  <span>You own every line</span>
                </div>

                <div className="animate-fade-in-up-delay-3 flex flex-wrap items-center justify-center gap-1.5 lg:justify-start">
                  <span className="text-[10px] text-muted-foreground/40 sm:text-[11px]">
                    Built for:
                  </span>
                  {[
                    "Next.js 14+",
                    "TypeScript",
                    "Prisma",
                    "Zustand",
                    "shadcn/ui",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="tech-chip rounded-full border border-border/60 bg-card/60 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground/70 backdrop-blur-sm sm:text-[11px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Terminal — always on lg+, hidden on mobile */}
                <div className="animate-fade-in-up-delay-4 hidden w-full lg:block mt-2">
                  <div className="terminal-glow-ring">
                    <TerminalDemo />
                  </div>
                </div>
              </div>

              {/* Right col: FeaturePreview */}
              <div className="animate-fade-in-up-delay-3 hidden lg:flex items-start justify-center pt-2">
                <div className="feature-preview-float">
                  <FeaturePreview />
                </div>
              </div>
            </div>

            {/* Terminal — mobile / tablet only */}
            <div className="animate-fade-in-up-delay-3 relative mt-10 flex justify-center lg:hidden">
              <div className="terminal-glow-ring w-full max-w-[600px]">
                <TerminalDemo />
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            §2  FEATURE MARQUEE
        ══════════════════════════════════════ */}
        <section
          className="relative border-b border-border/40 overflow-hidden bg-muted/10"
          aria-label="Feature registry"
        >
          <div className="marquee-fade-left absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none" />
          <div className="marquee-fade-right absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none" />
          <div className="py-3 sm:py-4">
            <div className="marquee-track flex gap-2.5">
              {[...marqueeFeatures, ...marqueeFeatures].map((slug, i) => (
                <span
                  key={i}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border/50 bg-card/60 px-3 py-1 font-mono text-[10px] text-muted-foreground/50 backdrop-blur-sm sm:text-[11px]"
                >
                  <span className="h-1 w-1 rounded-full bg-brand/40" />
                  {slug}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            §3  STATS STRIP
        ══════════════════════════════════════ */}
        <section className="border-b border-border/40 bg-muted/15">
          <div className="container py-7 md:py-9">
            <AnimateIn>
              <div className="mx-auto grid max-w-4xl grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-border/40">
                {statsStrip.map((s) => (
                  <div
                    key={s.label}
                    className="flex flex-col items-center gap-1 px-3 text-center sm:px-6"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-medium text-muted-foreground/30 line-through sm:text-base">
                        {s.before}
                      </span>
                      <ArrowRight className="h-3 w-3 shrink-0 text-brand/40" />
                      <span className="stat-shimmer font-mono text-sm font-bold sm:text-base">
                        {s.after}
                      </span>
                    </div>
                    <p className="text-[10px] text-muted-foreground/55 sm:text-[11px]">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </section>

        {/* ══════════════════════════════════════
            §4  ANATOMY
        ══════════════════════════════════════ */}
        <section className="container py-12 md:py-24">
          <AnimateIn>
            <div className="mb-8 text-center md:mb-12">
              <SectionLabel>Anatomy of a feature</SectionLabel>
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                What one command gives you
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground sm:text-base md:mt-3">
                Each primitive is a complete vertical slice — from UI to
                database. Not just a component.
              </p>
            </div>
          </AnimateIn>

          <div className="mx-auto max-w-5xl">
            <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 sm:pb-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible">
              {anatomyLayers.map((layer, i) => (
                <AnimateIn key={layer.label} delay={100 + i * 70}>
                  <div
                    className="anatomy-card-v2 group w-[200px] flex-shrink-0 snap-start rounded-xl border bg-card p-4 sm:w-[220px] md:w-auto md:h-full md:p-5 cursor-default"
                    style={
                      {
                        "--card-glow-shadow": layer.glowShadow,
                        "--card-glow-border": layer.glowBorder,
                      } as React.CSSProperties
                    }
                  >
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${layer.bg} md:h-10 md:w-10 transition-transform duration-200 group-hover:scale-110`}
                    >
                      <layer.icon
                        className={`h-4 w-4 ${layer.color} md:h-5 md:w-5`}
                      />
                    </div>
                    <h3 className="mt-3 text-xs font-semibold tracking-tight sm:text-sm">
                      {layer.label}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
                      {layer.description}
                    </p>
                    <pre className="mt-3 overflow-hidden rounded-lg bg-muted/50 p-2 font-mono text-[9px] leading-relaxed text-muted-foreground sm:text-[10px] sm:p-2.5">
                      {layer.code}
                    </pre>
                  </div>
                </AnimateIn>
              ))}
            </div>
            <div className="connector-line mx-auto mt-6 hidden h-px max-w-3xl lg:block" />
            <p className="mt-4 text-center text-[10px] text-muted-foreground/80 sm:text-xs">
              Component → Hook → Store → Server Action → Database Model
            </p>
          </div>
        </section>

        {/* ══════════════════════════════════════
            §5  SHIPS WITH
        ══════════════════════════════════════ */}
        {/* <section className="border-t border-border/50 bg-muted/20"> */}
        {/*   <div className="container py-12 md:py-24"> */}
        {/*     <AnimateIn> */}
        {/*       <div className="mb-8 text-center md:mb-12"> */}
        {/*         <SectionLabel>What ships</SectionLabel> */}
        {/*         <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl"> */}
        {/*           Everything included. Nothing missing. */}
        {/*         </h2> */}
        {/*         <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground sm:text-base md:mt-3"> */}
        {/*           Every feature is a complete vertical slice. No wiring */}
        {/*           required. */}
        {/*         </p> */}
        {/*       </div> */}
        {/*     </AnimateIn> */}
        {/*     <div className="mx-auto max-w-4xl grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4"> */}
        {/*       {shipsWithItems.map((item, i) => ( */}
        {/*         <AnimateIn key={item.label} delay={60 + i * 35}> */}
        {/*           <div className="ships-with-card group flex items-start gap-3 rounded-xl border bg-card p-4"> */}
        {/*             <div */}
        {/*               className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.bg} transition-transform duration-200 group-hover:scale-110`} */}
        {/*             > */}
        {/*               <item.icon className={`h-4 w-4 ${item.color}`} /> */}
        {/*             </div> */}
        {/*             <div className="min-w-0"> */}
        {/*               <h4 className="text-xs font-semibold tracking-tight sm:text-sm"> */}
        {/*                 {item.label} */}
        {/*               </h4> */}
        {/*               <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground"> */}
        {/*                 {item.desc} */}
        {/*               </p> */}
        {/*             </div> */}
        {/*           </div> */}
        {/*         </AnimateIn> */}
        {/*       ))} */}
        {/*     </div> */}
        {/*   </div> */}
        {/* </section> */}

        {/* ══════════════════════════════════════
            §6  BEFORE / AFTER
        ══════════════════════════════════════ */}
        <section className="border-t border-border/50">
          <div className="container py-12 md:py-20">
            <AnimateIn>
              <div className="mb-8 text-center md:mb-12">
                <SectionLabel>Why feature101</SectionLabel>
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                  Stop rebuilding the same patterns
                </h2>
              </div>
            </AnimateIn>
            <AnimateIn delay={100}>
              <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2 md:gap-6">
                <div className="panel-manual rounded-xl border p-4 sm:p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted shrink-0">
                      <FileCode className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground/60">
                      The manual way
                    </h3>
                  </div>
                  <div className="manual-rows-group space-y-1.5">
                    {manualSteps.map((step) => (
                      <div
                        key={step.file}
                        className="manual-file-row flex items-center justify-between rounded-lg bg-background/50 px-2.5 py-1.5 sm:px-3 sm:py-2 transition-all duration-150"
                      >
                        <span className="font-mono text-[11px] text-muted-foreground sm:text-xs">
                          {step.file}
                        </span>
                        <span className="ml-2 shrink-0 text-[11px] text-muted-foreground/50 sm:text-xs">
                          ~{step.lines} lines
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border/50 pt-4 sm:gap-4">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground/60">
                      <FileCode className="h-3.5 w-3.5" />
                      <span>{manualSteps.length} files</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground/60">
                      <Code2 className="h-3.5 w-3.5" />
                      <span>~{totalLines} lines</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground/60">
                      <Clock className="h-3.5 w-3.5" />
                      <span>~2 hours</span>
                    </div>
                  </div>
                </div>

                <div className="panel-feature101 rounded-xl border bg-card p-4 overflow-hidden sm:p-6 lg:w-120">
                  <div className="mb-4 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 shrink-0">
                      <Zap className="h-4 w-4 text-brand" />
                    </div>
                    <h3 className="text-sm font-semibold">
                      The feature101 way
                    </h3>
                  </div>
                  <div className="min-w-0 space-y-3 sm:space-y-4">
                    <CodeBlock
                      code="npx feature101@latest add like"
                      language="bash"
                    />
                    <CodeBlock
                      code={`import { LikeButton } from "@/features/like"

<LikeButton
  userId="user_123"
  targetId="post_123"
  targetType="post"
/>`}
                      language="tsx"
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border/50 pt-4 sm:gap-4">
                    <div className="flex items-center gap-1.5 text-xs text-brand">
                      <Terminal className="h-3.5 w-3.5" />
                      <span>1 command</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-brand">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>30 seconds</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-brand">
                      <Package className="h-3.5 w-3.5" />
                      <span>You own it</span>
                    </div>
                    <div
                      className="ml-auto flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium"
                      style={{
                        background: "oklch(0.55 0.18 150 / 12%)",
                        color: "oklch(0.6 0.18 150)",
                        border: "1px solid oklch(0.55 0.18 150 / 20%)",
                      }}
                    >
                      <Sparkles className="h-3 w-3" />
                      Save ~2 hours
                    </div>
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>
        </section>

        {/* ══════════════════════════════════════
            §7  DIFFERENTIATORS
        ══════════════════════════════════════ */}
        <section className="border-t border-border/50 bg-muted/20">
          <div className="container py-12 md:py-24">
            <AnimateIn>
              <div className="mb-8 text-center md:mb-12">
                <SectionLabel>Philosophy</SectionLabel>
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                  Built differently, on purpose
                </h2>
                <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground sm:text-base md:mt-3">
                  Every design decision is intentional. Here&apos;s what
                  separates feature101 from yet another component library.
                </p>
              </div>
            </AnimateIn>
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4">
              {differentiators.map((d, i) => (
                <AnimateIn key={d.label} delay={80 + i * 60}>
                  <div className="differentiator-card group rounded-xl border bg-card p-5 transition-all duration-200 hover:-translate-y-1">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${d.bg} transition-all duration-200 group-hover:scale-110`}
                    >
                      <d.icon className={`h-5 w-5 ${d.color}`} />
                    </div>
                    <h3 className="mt-4 text-sm font-semibold tracking-tight">
                      {d.label}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {d.description}
                    </p>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            §8  ROADMAP
        ══════════════════════════════════════ */}
        <section className="border-t border-border/50">
          <div className="container py-12 md:py-24">
            <AnimateIn>
              <div className="mb-8 text-center md:mb-12">
                <SectionLabel>Roadmap</SectionLabel>
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                  Features for every use case
                </h2>
                <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground sm:text-base md:mt-3">
                  From social engagement to ecommerce checkout. Each category
                  ships with production-ready primitives.
                </p>
              </div>
            </AnimateIn>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {categories.map((cat, index) => {
                const isAvailable = cat.available > 0;
                const isOrphaned =
                  orphanedLast && index === categories.length - 1;
                const cardContent = (
                  <>
                    <div className="flex items-start justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 sm:h-10 sm:w-10 transition-transform duration-200 group-hover:scale-110">
                        <cat.icon
                          className={`h-4 w-4 sm:h-5 sm:w-5 ${isAvailable ? "text-brand" : "text-muted-foreground"}`}
                        />
                      </div>
                      {isAvailable ? (
                        <Badge
                          variant="outline"
                          className="border-brand/30 bg-brand/5 text-[10px] font-medium text-brand"
                        >
                          {cat.available} available
                        </Badge>
                      ) : (
                        <Badge
                          variant="outline"
                          className="coming-soon-badge border-border/50 text-[10px] text-muted-foreground"
                        >
                          Coming soon
                        </Badge>
                      )}
                    </div>
                    <h3
                      className={`mt-3 text-sm font-semibold tracking-tight sm:mt-4 sm:text-base ${isAvailable ? "group-hover:text-brand transition-colors" : "text-muted-foreground"}`}
                    >
                      {cat.label}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1 sm:mt-3 sm:gap-1.5">
                      {cat.features.map((f) => (
                        <span
                          key={f}
                          className="rounded-md bg-muted/50 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </>
                );

                return isAvailable ? (
                  <div
                    key={cat.slug}
                    className={isOrphaned ? "lg:col-start-2" : ""}
                  >
                    <AnimateIn delay={80 + index * 50}>
                      <div className="category-glow-wrapper rounded-[13px] p-px">
                        <Link
                          href={cat.href!}
                          className="category-card category-card-available group block cursor-pointer rounded-xl border-0 bg-card p-4 sm:p-6"
                        >
                          {cardContent}
                        </Link>
                      </div>
                    </AnimateIn>
                  </div>
                ) : (
                  <div
                    key={cat.slug}
                    className={isOrphaned ? "lg:col-start-2" : ""}
                  >
                    <AnimateIn delay={80 + index * 50}>
                      <div
                        className="category-card category-card-disabled group rounded-xl border bg-card p-4 sm:p-6 cursor-not-allowed"
                        title="Coming soon — stay tuned"
                      >
                        {cardContent}
                      </div>
                    </AnimateIn>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            §9  HOW IT WORKS
        ══════════════════════════════════════ */}
        <section className="border-t border-border/50 bg-muted/20">
          <div className="container py-12 md:py-24">
            <AnimateIn>
              <div className="mb-8 text-center md:mb-12">
                <SectionLabel>How it works</SectionLabel>
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                  Three steps. Ship in seconds.
                </h2>
              </div>
            </AnimateIn>
            <div className="mx-auto max-w-3xl space-y-6 sm:space-y-8">
              <AnimateIn delay={80}>
                <div className="flex gap-4 sm:gap-5">
                  <div className="flex flex-col items-center">
                    <span className="step-number-v2 text-xs sm:text-sm">1</span>
                    <div className="mt-2 flex-1 w-px step-connector-v2" />
                  </div>
                  <div className="flex-1 min-w-0 pb-6 sm:pb-8">
                    <h3 className="text-sm font-semibold tracking-tight sm:text-base">
                      Pick a feature
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                      Browse the registry for the primitive you need.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                      {[
                        "like",
                        "follow",
                        "comment",
                        "feed",
                        "notifications",
                      ].map((f) => (
                        <span
                          key={f}
                          className="rounded-lg border bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground hover:border-brand/30 hover:text-brand transition-colors duration-150 sm:px-3 sm:py-1.5 sm:text-xs"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimateIn>

              <AnimateIn delay={150}>
                <div className="flex gap-4 sm:gap-5">
                  <div className="flex flex-col items-center">
                    <span className="step-number-v2 text-xs sm:text-sm">2</span>
                    <div className="mt-2 flex-1 w-px step-connector-v2" />
                  </div>
                  <div className="flex-1 min-w-0 pb-6 sm:pb-8">
                    <h3 className="text-sm font-semibold tracking-tight sm:text-base">
                      Run one command
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                      The CLI scaffolds all files and installs dependencies
                      automatically.
                    </p>
                    <div className="mt-3 sm:mt-4">
                      <CodeBlock
                        code="npx feature101@latest add like"
                        language="bash"
                      />
                    </div>
                  </div>
                </div>
              </AnimateIn>

              <AnimateIn delay={220}>
                <div className="flex gap-4 sm:gap-5">
                  <div className="flex flex-col items-center">
                    <span className="step-number-v2 text-xs sm:text-sm">3</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold tracking-tight sm:text-base">
                      Import and use
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                      The code is yours. Import the component and start
                      shipping.
                    </p>
                    <div className="mt-3 sm:mt-4">
                      <CodeBlock
                        code={`import { LikeButton } from "@/features/like";

export default function Post() {
  return (
    <LikeButton
      userId="user_123"
      targetId="post_123"
      targetType="post"
    />
  );
}`}
                        language="tsx"
                      />
                    </div>
                  </div>
                </div>
              </AnimateIn>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            §10  SHADCN CALLOUT
        ══════════════════════════════════════ */}
        <section className="border-t border-border/50">
          <div className="container py-12 md:py-20">
            <AnimateIn>
              <div
                className="shadcn-callout mx-auto max-w-4xl rounded-2xl border p-6 md:p-10"
                style={{
                  borderColor: "oklch(0.6 0.15 265 / 22%)",
                  background:
                    "linear-gradient(135deg, oklch(0.6 0.15 265 / 5%) 0%, oklch(0.6 0.15 265 / 2%) 100%)",
                }}
              >
                <div className="flex flex-col items-center gap-5 text-center">
                  <div
                    className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium"
                    style={{
                      background: "oklch(0.6 0.15 265 / 12%)",
                      color: "oklch(0.65 0.15 265)",
                      border: "1px solid oklch(0.6 0.15 265 / 25%)",
                    }}
                  >
                    <Palette className="h-3.5 w-3.5" />
                    shadcn/ui native
                  </div>
                  <div>
                    <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                      Polished UI, automatically
                    </h2>
                    <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
                      Every feature declares the shadcn/ui components it needs.
                      The CLI installs them — production-grade, accessible UI
                      without any extra setup.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                    {shadcnComponents.map((comp) => (
                      <span
                        key={comp}
                        className="shadcn-badge rounded-md px-2.5 py-1 font-mono text-xs"
                        style={{
                          background: "oklch(0.6 0.15 265 / 8%)",
                          color: "oklch(0.6 0.15 265)",
                          border: "1px solid oklch(0.6 0.15 265 / 18%)",
                        }}
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                  <div
                    className="mt-1 w-full max-w-lg rounded-xl border px-5 py-3 font-mono text-xs text-left leading-relaxed"
                    style={{
                      background: "oklch(0.13 0.02 280)",
                      borderColor: "oklch(0.25 0.03 280 / 50%)",
                      color: "oklch(0.65 0.05 280)",
                    }}
                  >
                    <span style={{ color: "oklch(0.6 0.15 265)" }}>
                      shadcnComponents
                    </span>
                    {': ["'}
                    <span style={{ color: "oklch(0.75 0.18 150)" }}>
                      button
                    </span>
                    {'"]  '}
                    <span style={{ color: "oklch(0.45 0.05 280)" }}>
                      {"// declared in feature config"}
                    </span>
                    <br />
                    <span style={{ color: "oklch(0.45 0.05 280)" }}>
                      {"// CLI auto-runs →"}
                    </span>
                    {" npx shadcn@latest add button"}
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>
        </section>

        {/* ══════════════════════════════════════
            §11  FAQ — shadcn Accordion
            Run: npx shadcn@latest add accordion
        ══════════════════════════════════════ */}
        <section className="border-t border-border/50 bg-muted/20">
          <div className="container py-12 md:py-24">
            <AnimateIn>
              <div className="mb-8 text-center md:mb-12">
                <SectionLabel>FAQ</SectionLabel>
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                  Common questions
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground sm:text-base md:mt-3">
                  Everything you need to know before running the first command.
                </p>
              </div>
            </AnimateIn>
            <AnimateIn delay={80}>
              <div className="mx-auto max-w-2xl">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, i) => (
                    <AccordionItem
                      key={faq.q}
                      value={`item-${i}`}
                      className="faq-accordion-item border-b border-border/50"
                    >
                      <AccordionTrigger className="faq-accordion-trigger py-4 text-sm font-semibold tracking-tight text-left hover:text-brand hover:no-underline transition-colors sm:py-5 sm:text-base [&[data-state=open]]:text-brand">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground sm:pb-5">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </AnimateIn>
          </div>
        </section>

        {/* ══════════════════════════════════════
            §12  CTA
        ══════════════════════════════════════ */}
        <section className="cta-section border-t border-border/50 relative overflow-hidden">
          <div
            className="cta-glow-backdrop absolute inset-0 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="cta-grain absolute inset-0 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="dot-grid absolute inset-0 opacity-25"
            aria-hidden="true"
          />

          <div className="relative container py-16 md:py-28">
            <AnimateIn>
              <div className="flex flex-col items-center text-center gap-4">
                <p className="text-xs font-medium uppercase tracking-widest text-brand sm:text-sm">
                  Ready to ship?
                </p>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
                  Your first feature is{" "}
                  <span className="hero-gradient-text">30 seconds</span> away.
                </h2>
                <p className="max-w-md text-sm text-muted-foreground sm:text-base">
                  One command. No black-box dependencies. You own every line of
                  code.
                </p>
                <div className="mt-2">
                  <CopyCommand code="npx feature101@latest add like" />
                </div>
                <div className="mt-2 flex w-full flex-col items-center gap-3 px-4 sm:w-auto sm:flex-row sm:px-0">
                  <Button
                    asChild
                    size="lg"
                    className="group glow-button w-full h-11 px-7 text-sm font-bold tracking-tight sm:w-auto sm:h-12 sm:px-9 sm:text-base bg-primary text-primary-foreground shadow-[0_0_16px_-4px_oklch(0.6_0.15_265/50%)] hover:brightness-110 hover:-translate-y-px active:translate-y-0 transition-all duration-150"
                  >
                    <Link href="/docs/installation">
                      Start Shipping
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="lg"
                    asChild
                    className="group w-full h-11 px-7 text-sm font-semibold sm:w-auto sm:h-12 sm:px-9 sm:text-base border border-[oklch(0.6_0.15_265/25%)] bg-[oklch(0.6_0.15_265/5%)] text-muted-foreground hover:border-[oklch(0.6_0.15_265/45%)] hover:bg-[oklch(0.6_0.15_265/10%)] hover:text-foreground hover:-translate-y-px active:translate-y-0 transition-all duration-150"
                  >
                    <Link href="/docs/features">
                      Browse Features
                      <ChevronRight className="h-4 w-4 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="lg"
                    asChild
                    className="group w-full h-11 px-7 text-sm font-semibold sm:w-auto sm:h-12 sm:px-9 sm:text-base border border-border/50 bg-transparent text-muted-foreground/60 hover:border-border hover:text-muted-foreground hover:-translate-y-px active:translate-y-0 transition-all duration-150"
                  >
                    <a
                      href="https://www.npmjs.com/package/feature101"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on npm
                      <ExternalLink className="ml-2 h-3.5 w-3.5 opacity-50" />
                    </a>
                  </Button>
                </div>
              </div>
            </AnimateIn>
          </div>
        </section>
      </main>
    </div>
  );
}
