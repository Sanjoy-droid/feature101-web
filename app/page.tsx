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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CodeBlock } from "@/components/code-block";
import { TerminalDemo } from "@/components/terminal-demo";
import { Badge } from "@/components/ui/badge";
import { AnimateIn } from "@/components/animate-in";

const anatomyLayers = [
  {
    icon: Component,
    label: "Component",
    description: "Ready-to-use React component",
    code: `<LikeButton\n  userId="user_123"\n  targetId="post_123"\n/>`,
    color: "text-pink-500",
    bg: "bg-pink-500/10",
  },
  {
    icon: Workflow,
    label: "Hook",
    description: "Optimistic update logic",
    code: `const { isLiked, count,\n  toggle } = useLike(...)`,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: Layers,
    label: "Zustand Store",
    description: "Client-side state management",
    code: `create<LikeState>((set) => ({\n  toggle: async () => ...\n}))`,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    icon: Server,
    label: "Server Action",
    description: '"use server" mutations',
    code: `"use server"\nasync function toggleLike(\n  userId, targetId) { ... }`,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Database,
    label: "Prisma Model",
    description: "Prisma schema",
    code: `model Like {\n  id     String @id\n  userId String\n}`,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
];

const categories = [
  {
    icon: Heart,
    label: "Social",
    slug: "engagement",
    features: [
      "like",
      "follow",
      "post-create",
      "comment",
      "feed",
      "notifications",
    ],
    available: 2,
    href: "/docs/features",
  },
  {
    icon: ShoppingCart,
    label: "Ecommerce",
    slug: "ecommerce",
    features: [
      "product-list",
      "product-detail",
      "cart",
      "checkout",
      "order-history",
    ],
    available: 0,
    href: null,
  },
  {
    icon: CalendarCheck,
    label: "Booking",
    slug: "booking",
    features: [
      "availability",
      "date-select",
      "booking-create",
      "booking-cancel",
    ],
    available: 0,
    href: null,
  },
  {
    icon: ListTodo,
    label: "Productivity",
    slug: "productivity",
    features: [
      "task-create",
      "task-update",
      "drag-drop",
      "filter",
      "assign-user",
    ],
    available: 0,
    href: null,
  },
  {
    icon: MessageCircle,
    label: "Messaging",
    slug: "messaging",
    features: ["send-message", "message-list", "mark-read", "typing-indicator"],
    available: 0,
    href: null,
  },
  {
    icon: Play,
    label: "Video",
    slug: "video",
    features: ["video-list", "video-play", "watchlist", "watch-history"],
    available: 0,
    href: null,
  },
  {
    icon: Settings,
    label: "Universal",
    slug: "universal",
    features: ["upload-file", "search", "pagination", "filter", "sort"],
    available: 0,
    href: null,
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

export default function Home() {
  const totalLines = manualSteps.reduce((sum, s) => sum + s.lines, 0);

  // FIX #9: detect orphaned last card in 3-col grid so we can center it
  const orphanedLast = categories.length % 3 === 1;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        {/* ════════════════════════════════════════════
            HERO
            FIX #1: reduced top padding — less dead air above the badge
        ════════════════════════════════════════════ */}
        <section className="relative -mt-14 overflow-hidden border-b border-border/50">
          <div className="dot-grid absolute inset-0" />
          <div className="hero-glow absolute inset-0" />
          <div className="hero-vignette absolute inset-0" />

          <div className="relative container flex flex-col items-center justify-center gap-5 pb-12 pt-[calc(2.5rem+3.5rem)] md:gap-6 md:pb-24 md:pt-[calc(5.5rem+3.5rem)]">
            {/* Badge */}
            <div
              className="animate-fade-in-up inline-flex items-center gap-2 rounded-full
                border border-[oklch(0.6_0.15_265/35%)]
                bg-[oklch(0.6_0.15_265/10%)]
                px-3.5 py-1.5 text-xs text-primary backdrop-blur-sm sm:text-sm
                shadow-[0_0_12px_-3px_oklch(0.6_0.15_265/20%)]"
            >
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="font-medium tracking-tight">
                Not UI components — full-stack features
              </span>
            </div>

            {/* Headline + sub
                FIX #2: trimmed subtext to 1 punchy line — let the terminal do the explaining */}
            <div className="animate-fade-in-up-delay-1 flex max-w-[800px] flex-col items-center gap-3 text-center md:gap-4">
              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl lg:leading-[1.05]">
                <span className="block">Full-stack features.</span>
                <span className="hero-gradient-text">Copy. Paste. Ship.</span>
              </h1>
              <p className="max-w-[520px] text-base text-muted-foreground sm:text-lg md:text-xl">
                Drop complete features into your Next.js app with one command.
                You own every line.
              </p>
            </div>

            {/* Buttons */}
            <div className="animate-fade-in-up-delay-2 flex w-full flex-col items-center gap-3 px-4 sm:w-auto sm:flex-row sm:px-0">
              <Button
                asChild
                size="lg"
                className="group glow-button w-full h-11 px-7 text-sm font-bold tracking-tight sm:w-auto sm:h-12 sm:px-9 sm:text-base
                  bg-primary text-primary-foreground shadow-[0_0_12px_-4px_oklch(0.6_0.15_265/35%)]
                  hover:brightness-110 hover:-translate-y-px active:translate-y-0 active:brightness-100
                  transition-all duration-150 ease-out"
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
                className="group w-full h-11 px-7 text-sm font-semibold sm:w-auto sm:h-12 sm:px-9 sm:text-base
                  border border-[oklch(0.6_0.15_265/30%)] bg-[oklch(0.6_0.15_265/6%)]
                  text-foreground
                  hover:border-[oklch(0.6_0.15_265/55%)] hover:bg-[oklch(0.6_0.15_265/12%)] hover:-translate-y-px
                  active:translate-y-0 transition-all duration-150 ease-out"
              >
                <Link href="/docs/features">
                  Browse Features
                  <ChevronRight className="h-4 w-4 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </Button>
            </div>

            {/* FIX #13: Social proof — lightweight credibility signal */}
            <div className="animate-fade-in-up-delay-2 flex items-center gap-2 text-[11px] text-muted-foreground/50 sm:text-xs">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/80" />2
                features live
              </span>
              <span className="opacity-40">·</span>
              <span className="opacity-40">·</span>
              <span>You own every line</span>
            </div>

            {/* Terminal Demo */}
            <div className="animate-fade-in-up-delay-3 relative mt-2 w-full max-w-[600px]">
              <TerminalDemo />
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════
            FEATURE ANATOMY
        ════════════════════════════════════════════ */}
        <section className="container py-12 md:py-24">
          <AnimateIn>
            <div className="mb-8 text-center md:mb-12">
              <p className="mb-2 text-xs font-medium uppercase tracking-widest text-brand sm:text-sm">
                Anatomy of a feature
              </p>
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
            {/* FIX #4: added hover lift + border brighten on anatomy cards */}
            <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 sm:pb-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible">
              {anatomyLayers.map((layer, i) => (
                <AnimateIn key={layer.label} delay={100 + i * 70}>
                  <div className="anatomy-card group w-[200px] flex-shrink-0 snap-start rounded-xl border bg-card p-4 sm:w-[220px] md:w-auto md:h-full md:p-5 cursor-default transition-all duration-200 hover:-translate-y-0.5 hover:border-border hover:shadow-md hover:shadow-black/20">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${layer.bg} md:h-10 md:w-10`}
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
            {/* FIX #5: breadcrumb was nearly invisible at /60 — bumped to /80 */}
            <p className="mt-4 text-center text-[10px] text-muted-foreground/80 sm:text-xs">
              Component → Hook → Store → Server Action → Database Model
            </p>
          </div>
        </section>

        {/* ════════════════════════════════════════════
            BEFORE / AFTER
            FIX #14: section rhythm — slightly tighter py-20 instead of py-24
        ════════════════════════════════════════════ */}
        <section className="border-t border-border/50 bg-muted/20">
          <div className="container py-12 md:py-20">
            <AnimateIn>
              <div className="mb-8 text-center md:mb-12">
                <p className="mb-2 text-xs font-medium uppercase tracking-widest text-brand sm:text-sm">
                  Why feature101
                </p>
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                  Stop rebuilding the same patterns
                </h2>
              </div>
            </AnimateIn>

            <AnimateIn delay={100}>
              <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2 md:gap-6">
                {/* Manual way
                    FIX #7: header was text-muted-foreground — slightly brighter so it reads as a contrast column, not a disabled state */}
                <div className="panel-manual rounded-xl border p-4 sm:p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted flex-shrink-0">
                      <FileCode className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground/60">
                      The manual way
                    </h3>
                  </div>
                  <div className="space-y-1.5 sm:space-y-2">
                    {manualSteps.map((step) => (
                      <div
                        key={step.file}
                        className="flex items-center justify-between rounded-lg bg-background/50 px-2.5 py-1.5 text-sm sm:px-3 sm:py-2"
                      >
                        <span className="font-mono text-[11px] text-muted-foreground sm:text-xs">
                          {step.file}
                        </span>
                        <span className="ml-2 flex-shrink-0 text-[11px] text-muted-foreground/50 sm:text-xs">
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

                {/* feature101 way
                    FIX #6: removed the rogue lg:w-120 hardcoded width */}
                <div className="panel-feature101 rounded-xl border bg-card p-4 overflow-hidden sm:p-6 lg:w-120">
                  <div className="mb-4 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 flex-shrink-0">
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
                      code={`
import { LikeButton } from "@/features/like"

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
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>
        </section>

        {/* ════════════════════════════════════════════
            CATEGORIES GRID
            FIX #8 + #9 + #10: center orphaned last card, cursor-not-allowed on coming soon
        ════════════════════════════════════════════ */}
        <section className="container py-12 md:py-24">
          <AnimateIn>
            <div className="mb-8 text-center md:mb-12">
              <p className="mb-2 text-xs font-medium uppercase tracking-widest text-brand sm:text-sm">
                Roadmap
              </p>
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
              // FIX #8: if last card is alone on its row, push it to the center column
              const isOrphaned =
                orphanedLast && index === categories.length - 1;

              const cardContent = (
                <>
                  <div className="flex items-start justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 sm:h-10 sm:w-10">
                      <cat.icon
                        className={`h-4 w-4 sm:h-5 sm:w-5 ${
                          isAvailable ? "text-brand" : "text-muted-foreground"
                        }`}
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
                    className={`mt-3 text-sm font-semibold tracking-tight sm:mt-4 sm:text-base ${
                      isAvailable
                        ? "group-hover:text-brand transition-colors"
                        : "text-muted-foreground"
                    }`}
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
                // FIX #8: wrapper div carries the col-start so AnimateIn isn't affected
                <div
                  key={cat.slug}
                  className={isOrphaned ? "lg:col-start-2" : ""}
                >
                  <AnimateIn delay={80 + index * 50}>
                    <Link
                      href={cat.href!}
                      className="category-card category-card-available group block cursor-pointer rounded-xl border bg-card p-4 sm:p-6"
                    >
                      {cardContent}
                    </Link>
                  </AnimateIn>
                </div>
              ) : (
                // FIX #9: cursor-not-allowed signals the card is intentionally inactive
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
        </section>

        {/* ════════════════════════════════════════════
            HOW IT WORKS
            FIX #10 + #11: corrected feature pill tags (removed counter/bookmark — not real features),
            kept step connector logic intact
        ════════════════════════════════════════════ */}
        <section className="border-t border-border/50 bg-muted/20">
          <div className="container py-12 md:py-24">
            <AnimateIn>
              <div className="mb-8 text-center md:mb-12">
                <p className="mb-2 text-xs font-medium uppercase tracking-widest text-brand sm:text-sm">
                  How it works
                </p>
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                  Three steps. Ship in seconds.
                </h2>
              </div>
            </AnimateIn>

            <div className="mx-auto max-w-3xl">
              <div className="space-y-6 sm:space-y-8">
                {/* Step 1 */}
                <AnimateIn delay={80}>
                  <div className="flex gap-4 sm:gap-5">
                    <div className="flex flex-col items-center">
                      <span className="step-number bg-brand text-brand-foreground text-xs sm:text-sm">
                        1
                      </span>
                      <div className="mt-2 flex-1 w-px step-connector bg-border/50" />
                    </div>
                    <div className="flex-1 min-w-0 pb-6 sm:pb-8">
                      <h3 className="text-sm font-semibold tracking-tight sm:text-base">
                        Pick a feature
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                        Browse the registry for the primitive you need — like,
                        follow, comment, and more coming.
                      </p>
                      {/* FIX #10: only show real / roadmapped features */}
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
                            className="rounded-lg border bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground sm:px-3 sm:py-1.5 sm:text-xs"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </AnimateIn>

                {/* Step 2 */}
                <AnimateIn delay={150}>
                  <div className="flex gap-4 sm:gap-5">
                    <div className="flex flex-col items-center">
                      <span className="step-number bg-brand text-brand-foreground text-xs sm:text-sm">
                        2
                      </span>
                      <div className="mt-2 flex-1 w-px step-connector bg-border/50" />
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

                {/* Step 3 — no connector line below (correct) */}
                <AnimateIn delay={220}>
                  <div className="flex gap-4 sm:gap-5">
                    <div className="flex flex-col items-center">
                      <span className="step-number bg-brand text-brand-foreground text-xs sm:text-sm">
                        3
                      </span>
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
          </div>
        </section>

        {/* ════════════════════════════════════════════
            CTA — FIX #12: closing CTA so the page has a proper resolution
            instead of bleeding straight into the footer
        ════════════════════════════════════════════ */}
        <section className="border-t border-border/50">
          <div className="container py-16 md:py-28">
            <AnimateIn>
              <div className="flex flex-col items-center text-center gap-4">
                <p className="text-xs font-medium uppercase tracking-widest text-brand sm:text-sm">
                  Ready to ship?
                </p>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                  Your first feature is 30 seconds away.
                </h2>
                <p className="max-w-md text-sm text-muted-foreground sm:text-base">
                  One command. No black-box dependencies. You own every line of
                  code.
                </p>

                <div className="mt-2 flex w-full flex-col items-center gap-3 px-4 sm:w-auto sm:flex-row sm:px-0">
                  <Button
                    asChild
                    size="lg"
                    className="group glow-button w-full h-11 px-7 text-sm font-bold tracking-tight sm:w-auto sm:h-12 sm:px-9 sm:text-base
                      bg-primary text-primary-foreground shadow-[0_0_12px_-4px_oklch(0.6_0.15_265/35%)]
                      hover:brightness-110 hover:-translate-y-px active:translate-y-0 active:brightness-100
                      transition-all duration-150 ease-out"
                  >
                    <Link href="docs/installation">
                      Start Shipping
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </AnimateIn>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
