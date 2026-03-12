import Link from "next/link";
import {
  ArrowRight,
  Terminal,
  Package,
  Zap,
  Code2,
  Blocks,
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
    description: "DB-agnostic schema",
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
    available: 3,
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

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        {/* ════════════════════════════════════════════
            HERO
        ════════════════════════════════════════════ */}
        <section className="relative overflow-hidden border-b border-border/50">
          <div className="dot-grid absolute inset-0" />
          <div className="relative container flex flex-col items-center justify-center gap-6 pb-16 pt-20 md:pb-24 md:pt-32">
            {/* Badge */}
            <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-brand/20 dark:bg-slate-900 px-4 py-1.5 text-sm text-brand ">
              <Blocks className="h-3.5 w-3.5" />
              <span className="font-medium ">
                Not UI components — full-stack features
              </span>
            </div>

            <div className="animate-fade-in-up-delay-1 flex max-w-[800px] flex-col items-center gap-4 text-center">
              <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl lg:leading-[1.05]">
                <span className="block">Ship features,</span>
                <span className="text-brand">not boilerplate.</span>
              </h1>
              <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl">
                Production-ready primitives with hooks, server actions, Zustand
                stores, and Prisma schemas. One command. You own the code.
              </p>
            </div>

            <div className="animate-fade-in-up-delay-2 flex flex-col items-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-brand text-brand-foreground hover:bg-brand/90 glow-button h-12 px-8 text-base font-medium"
              >
                <Link href="/docs/getting-started">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="h-12 px-8 text-base"
              >
                <Link href="/docs/features">Browse Features</Link>
              </Button>
            </div>

            {/* Terminal Demo */}
            <div className="animate-fade-in-up-delay-3 mt-4 w-full max-w-[600px]">
              <TerminalDemo />
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════
            FEATURE ANATOMY — "What one command gives you"
        ════════════════════════════════════════════ */}
        <section className="container py-16 md:py-24">
          <AnimateIn>
            <div className="mb-12 text-center">
              <p className="mb-2 text-sm font-medium uppercase tracking-widest text-brand">
                Anatomy of a feature
              </p>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                What one command gives you
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
                Each primitive is a complete vertical slice — from UI to
                database. Not just a component.
              </p>
            </div>
          </AnimateIn>

          {/* Layer cards */}
          <AnimateIn delay={100}>
            <div className="mx-auto max-w-5xl">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {anatomyLayers.map((layer) => (
                  <div
                    key={layer.label}
                    className="anatomy-card group rounded-xl border bg-card p-5"
                  >
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${layer.bg}`}
                    >
                      <layer.icon className={`h-5 w-5 ${layer.color}`} />
                    </div>
                    <h3 className="mt-3 text-sm font-semibold tracking-tight">
                      {layer.label}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {layer.description}
                    </p>
                    <pre className="mt-3 overflow-hidden rounded-lg bg-muted/50 p-2.5 font-mono text-[10px] leading-relaxed text-muted-foreground">
                      {layer.code}
                    </pre>
                  </div>
                ))}
              </div>

              {/* Connector line */}
              <div className="connector-line mx-auto mt-6 hidden h-px max-w-3xl lg:block" />
              <p className="mt-4 text-center text-xs text-muted-foreground/60">
                Component → Hook → Store → Server Action → Database Model
              </p>
            </div>
          </AnimateIn>
        </section>

        {/* ════════════════════════════════════════════
            BEFORE / AFTER
        ════════════════════════════════════════════ */}
        <section className="border-t border-border/50 bg-muted/20">
          <div className="container py-16 md:py-24">
            <AnimateIn>
              <div className="mb-12 text-center">
                <p className="mb-2 text-sm font-medium uppercase tracking-widest text-brand">
                  Why feature101
                </p>
                <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                  Stop rebuilding the same patterns
                </h2>
              </div>
            </AnimateIn>

            <AnimateIn delay={100}>
              <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
                {/* Manual way */}
                <div className="panel-manual rounded-xl border p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                      <FileCode className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <h3 className="text-sm font-semibold text-muted-foreground">
                      The manual way
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {manualSteps.map((step) => (
                      <div
                        key={step.file}
                        className="flex items-center justify-between rounded-lg bg-background/50 px-3 py-2 text-sm"
                      >
                        <span className="font-mono text-xs text-muted-foreground">
                          {step.file}
                        </span>
                        <span className="text-xs text-muted-foreground/50">
                          ~{step.lines} lines
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-4 border-t border-border/50 pt-4">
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

                {/* feature101 way */}
                <div className="panel-feature101 rounded-xl border bg-card p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10">
                      <Zap className="h-4 w-4 text-brand" />
                    </div>
                    <h3 className="text-sm font-semibold">
                      The feature101 way
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <CodeBlock
                      code="npx feature101@latest add like"
                      language="bash"
                    />
                    <CodeBlock
                      code={`import { LikeButton } from "@/features/like";

<LikeButton
  userId="user_123"
  targetId="post_123"
  targetType="post"
/>`}
                      language="tsx"
                    />
                  </div>

                  <div className="mt-4 flex items-center gap-4 border-t border-border/50 pt-4">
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
        ════════════════════════════════════════════ */}
        <section className="container py-16 md:py-24">
          <AnimateIn>
            <div className="mb-12 text-center">
              <p className="mb-2 text-sm font-medium uppercase tracking-widest text-brand">
                Roadmap
              </p>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                Features for every use case
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
                From social engagement to ecommerce checkout. Each category
                ships with production-ready primitives.
              </p>
            </div>
          </AnimateIn>

          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => {
              const isAvailable = cat.available > 0;

              const cardContent = (
                <>
                  <div className="flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10">
                      <cat.icon
                        className={`h-5 w-5 ${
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
                    className={`mt-4 font-semibold tracking-tight ${
                      isAvailable
                        ? "group-hover:text-brand transition-colors"
                        : "text-muted-foreground"
                    }`}
                  >
                    {cat.label}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cat.features.map((f) => (
                      <span
                        key={f}
                        className="rounded-md bg-muted/50 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </>
              );

              return isAvailable ? (
                <AnimateIn
                  key={cat.slug}
                  delay={80 + categories.indexOf(cat) * 50}
                >
                  <Link
                    href={cat.href!}
                    className="category-card category-card-available group block cursor-pointer rounded-xl border bg-card p-6"
                  >
                    {cardContent}
                  </Link>
                </AnimateIn>
              ) : (
                <AnimateIn
                  key={cat.slug}
                  delay={80 + categories.indexOf(cat) * 50}
                >
                  <div className="category-card group rounded-xl border bg-card p-6 opacity-60">
                    {cardContent}
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </section>

        {/* ════════════════════════════════════════════
            HOW IT WORKS
        ════════════════════════════════════════════ */}
        <section className="border-t border-border/50 bg-muted/20">
          <div className="container py-16 md:py-24">
            <AnimateIn>
              <div className="mb-12 text-center">
                <p className="mb-2 text-sm font-medium uppercase tracking-widest text-brand">
                  How it works
                </p>
                <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                  Three steps. Ship in seconds.
                </h2>
              </div>
            </AnimateIn>

            <div className="mx-auto max-w-3xl">
              <div className="space-y-8">
                {/* Step 1 */}
                <AnimateIn delay={80}>
                  <div className="flex gap-5">
                    <div className="flex flex-col items-center">
                      <span className="step-number bg-brand text-brand-foreground">
                        1
                      </span>
                      <div className="mt-2 flex-1 w-px bg-border/50" />
                    </div>
                    <div className="flex-1 pb-8">
                      <h3 className="font-semibold tracking-tight">
                        Pick a feature
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Browse the registry for the primitive you need — like,
                        follow, counter, and more coming.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {[
                          "like",
                          "follow",
                          "counter",
                          "comment",
                          "bookmark",
                        ].map((f) => (
                          <span
                            key={f}
                            className="rounded-lg border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground"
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
                  <div className="flex gap-5">
                    <div className="flex flex-col items-center">
                      <span className="step-number bg-brand text-brand-foreground">
                        2
                      </span>
                      <div className="mt-2 flex-1 w-px bg-border/50" />
                    </div>
                    <div className="flex-1 pb-8">
                      <h3 className="font-semibold tracking-tight">
                        Run one command
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        The CLI scaffolds all files and installs dependencies
                        automatically.
                      </p>
                      <div className="mt-4">
                        <CodeBlock
                          code="npx feature101@latest add like"
                          language="bash"
                        />
                      </div>
                    </div>
                  </div>
                </AnimateIn>

                {/* Step 3 */}
                <AnimateIn delay={220}>
                  <div className="flex gap-5">
                    <div className="flex flex-col items-center">
                      <span className="step-number bg-brand text-brand-foreground">
                        3
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold tracking-tight">
                        Import and use
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        The code is yours. Import the component and start
                        shipping.
                      </p>
                      <div className="mt-4">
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
            OPEN SOURCE CTA
        ════════════════════════════════════════════ */}
        {/* <section className="cta-gradient border-t border-border/50"> */}
        {/*   <div className="container py-16 md:py-24"> */}
        {/*     <div className="mx-auto max-w-2xl text-center"> */}
        {/*       <h2 className="text-2xl font-bold tracking-tight md:text-3xl"> */}
        {/*         Open source. Community driven. */}
        {/*       </h2> */}
        {/*       <p className="mx-auto mt-3 max-w-lg text-muted-foreground"> */}
        {/*         feature101 is free and open source. Star us on GitHub, */}
        {/*         contribute a feature, or just use it to ship faster. */}
        {/*       </p> */}
        {/**/}
        {/*       <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"> */}
        {/*         <Button */}
        {/*           asChild */}
        {/*           size="lg" */}
        {/*           className="bg-brand text-brand-foreground hover:bg-brand/90 glow-button h-12 px-8 text-base font-medium" */}
        {/*         > */}
        {/*           <a */}
        {/*             href="https://github.com/feature101" */}
        {/*             target="_blank" */}
        {/*             rel="noopener noreferrer" */}
        {/*           > */}
        {/*             <Github className="mr-2 h-4 w-4" /> */}
        {/*             Star on GitHub */}
        {/*           </a> */}
        {/*         </Button> */}
        {/*         <Button */}
        {/*           variant="outline" */}
        {/*           size="lg" */}
        {/*           asChild */}
        {/*           className="h-12 px-8 text-base" */}
        {/*         > */}
        {/*           <Link href="/docs/getting-started">Read the Docs</Link> */}
        {/*         </Button> */}
        {/*       </div> */}
        {/**/}
        {/*       <div className="mt-10 flex flex-wrap items-center justify-center gap-3"> */}
        {/*         {[ */}
        {/*           "Next.js", */}
        {/*           "TypeScript", */}
        {/*           "Prisma", */}
        {/*           "Zustand", */}
        {/*           "Server Actions", */}
        {/*           "Tailwind CSS", */}
        {/*         ].map((tech) => ( */}
        {/*           <span */}
        {/*             key={tech} */}
        {/*             className="rounded-full border border-border/50 bg-card px-3 py-1 text-xs text-muted-foreground" */}
        {/*           > */}
        {/*             {tech} */}
        {/*           </span> */}
        {/*         ))} */}
        {/*       </div> */}
        {/*     </div> */}
        {/*   </div> */}
        {/* </section> */}
      </main>

      <Footer />
    </div>
  );
}
