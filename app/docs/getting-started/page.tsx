import { DocsLayout } from "@/components/docs-layout";
import Link from "next/link";
import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  Package,
  Code2,
  Database,
  Layers,
  Shield,
} from "lucide-react";

export default function GettingStartedPage() {
  return (
    <DocsLayout>
      <div className="space-y-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link
            href="/docs/getting-started"
            className="transition-colors hover:text-foreground"
          >
            Docs
          </Link>
          <span className="text-muted-foreground/40">/</span>
          <span className="font-medium text-foreground">Introduction</span>
        </nav>

        {/* Hero Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3 py-1 text-xs font-semibold text-brand">
            <Zap className="h-3 w-3" />
            Ship your first feature in 30 seconds
          </div>
          <h1 className="scroll-m-20 text-3xl font-bold tracking-tight">
            Introduction
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            feature101 is a collection of production-ready, full-stack
            primitives for Next.js. One command drops a complete feature into
            your project. You own every line.
          </p>
        </div>

        {/* Quick Start Banner */}
        <div className="rounded-xl border border-brand/20 bg-brand/5 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-brand" />
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand">
              Quick Start
            </h3>
          </div>
          <CodeBlock code="npx feature101@latest add like" language="bash" />
          <p className="text-sm text-muted-foreground">
            That&apos;s it. 9 files, a Prisma model, optimistic updates, and a
            ready-to-import component — installed in ~30 seconds.
          </p>
          <Link
            href="/docs/installation"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand/80"
          >
            Full installation guide <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* What is feature101 */}
        <div className="space-y-6">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            What is feature101?
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Think of it like{" "}
            <Link
              href="https://ui.shadcn.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-4 decoration-primary/40 transition-colors duration-150 hover:decoration-primary"
            >
              shadcn/ui
            </Link>{" "}
            — but instead of dropping a Button into your project, it drops an
            entire production-ready feature. Not just the UI. The hook, the
            store, the server action, the database model. All of it.
          </p>

          {/* Comparison table */}
          <div className="overflow-hidden rounded-xl border border-border/60">
            <div className="grid grid-cols-3 border-b border-border/60 bg-muted/40 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <div className="px-4 py-3" />
              <div className="border-l border-border/60 px-4 py-3">
                shadcn/ui
              </div>
              <div className="border-l border-border/60 px-4 py-3 text-brand">
                feature101
              </div>
            </div>
            {[
              {
                label: "What it drops",
                shadcn: "UI component",
                f101: "Full-stack feature",
              },
              {
                label: "Covers",
                shadcn: "Styling + accessibility",
                f101: "UI → Hook → Store → API → DB",
              },
              { label: "You own the code", shadcn: "✓ Yes", f101: "✓ Yes" },
              {
                label: "Database layer",
                shadcn: "—",
                f101: "Prisma model + migration",
              },
              {
                label: "State management",
                shadcn: "—",
                f101: "Zustand + optimistic updates",
              },
              {
                label: "Server mutations",
                shadcn: "—",
                f101: "Server Actions included",
              },
            ].map((row, i) => (
              <div
                key={i}
                className={`grid grid-cols-3 border-b border-border/40 text-sm last:border-0 ${
                  i % 2 !== 0 ? "bg-muted/20" : ""
                }`}
              >
                <div className="px-4 py-3 font-medium text-foreground/80">
                  {row.label}
                </div>
                <div className="border-l border-border/40 px-4 py-3 text-muted-foreground">
                  {row.shadcn}
                </div>
                <div className="border-l border-border/40 px-4 py-3 font-medium text-brand">
                  {row.f101}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What one command generates */}
        <div className="space-y-6">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            What one command generates
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Running{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-brand">
              npx feature101@latest add like
            </code>{" "}
            creates this complete file structure in your project:
          </p>

          {/* File tree with layer tags */}
          <div className="overflow-hidden rounded-xl border border-border/60 bg-card font-mono text-sm">
            <div className="border-b border-border/60 bg-muted/40 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Generated output
            </div>
            <div className="space-y-0.5 p-4">
              {(
                [
                  {
                    indent: 0,
                    name: "features/like/",
                    type: "dir",
                    label: null,
                    tag: null,
                  },
                  {
                    indent: 1,
                    name: "index.ts",
                    type: "file",
                    label: "barrel export",
                    tag: null,
                  },
                  {
                    indent: 1,
                    name: "like.types.ts",
                    type: "file",
                    label: "TypeScript interfaces",
                    tag: "client",
                  },
                  {
                    indent: 1,
                    name: "like.store.ts",
                    type: "file",
                    label: "Zustand store",
                    tag: "zustand",
                  },
                  {
                    indent: 1,
                    name: "like.hooks.tsx",
                    type: "file",
                    label: "optimistic updates",
                    tag: "client",
                  },
                  {
                    indent: 1,
                    name: "like.actions.ts",
                    type: "file",
                    label: "DB mutations",
                    tag: "server",
                  },
                  {
                    indent: 1,
                    name: "components/",
                    type: "dir",
                    label: null,
                    tag: null,
                  },
                  {
                    indent: 2,
                    name: "LikeButton.tsx",
                    type: "file",
                    label: "ready-to-use component",
                    tag: "client",
                  },
                  {
                    indent: 0,
                    name: "lib/",
                    type: "dir",
                    label: null,
                    tag: null,
                  },
                  {
                    indent: 1,
                    name: "prisma.ts",
                    type: "file",
                    label: "singleton (shared)",
                    tag: null,
                  },
                  {
                    indent: 0,
                    name: "prisma/",
                    type: "dir",
                    label: null,
                    tag: null,
                  },
                  {
                    indent: 1,
                    name: "schema.prisma",
                    type: "file",
                    label: "Like model merged in",
                    tag: "prisma",
                  },
                  {
                    indent: 0,
                    name: "prisma.config.ts",
                    type: "file",
                    label: "Prisma + dotenv config",
                    tag: null,
                  },
                ] as {
                  indent: number;
                  name: string;
                  type: string;
                  label: string | null;
                  tag: string | null;
                }[]
              ).map((item, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-2 py-0.5 ${
                    item.type === "dir"
                      ? "text-muted-foreground"
                      : "text-foreground/80"
                  }`}
                  style={{ paddingLeft: `${item.indent * 1.25}rem` }}
                >
                  <span className="select-none text-muted-foreground/40">
                    {item.type === "dir" ? "▸" : "├─"}
                  </span>
                  <span className={item.type === "dir" ? "font-semibold" : ""}>
                    {item.name}
                  </span>
                  {item.label && (
                    <span className="ml-1 font-sans text-xs text-muted-foreground/50">
                      — {item.label}
                    </span>
                  )}
                  {item.tag && (
                    <span className={`fp-tag ml-auto tag-${item.tag}`}>
                      {item.tag}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Philosophy */}
        <div className="space-y-6">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Philosophy
          </h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              <strong className="text-foreground">You own the code.</strong>{" "}
              When you run the CLI, files are copied directly into your project.
              There&apos;s no npm package to update, no breaking changes to
              absorb, no runtime you don&apos;t control. Every single line is
              yours to read, modify, and delete.
            </p>
            <p>
              <strong className="text-foreground">
                No magic, no black boxes.
              </strong>{" "}
              The patterns inside each primitive are the same ones you&apos;d
              write yourself — React hooks, Zustand stores, Server Actions,
              Prisma models. The difference is you don&apos;t have to write them
              from scratch on every new project.
            </p>
            <p>
              <strong className="text-foreground">
                Inspired by shadcn/ui.
              </strong>{" "}
              The same copy-paste philosophy, applied one level up: full-stack
              feature slices instead of UI components. The two tools complement
              each other — shadcn/ui handles your design system, feature101
              handles your features.
            </p>
          </div>

          <div className="mt-2 grid gap-3 sm:grid-cols-3">
            {[
              {
                icon: Package,
                label: "No package updates",
                desc: "Code is copied in, not installed as a dependency",
              },
              {
                icon: Code2,
                label: "Full transparency",
                desc: "Read every line of every generated file",
              },
              {
                icon: Shield,
                label: "Zero vendor lock-in",
                desc: "Delete it, fork it, rewrite it — it's your code",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="space-y-1.5 rounded-lg border border-border/50 bg-muted/30 p-4"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand" />
                  <span className="text-sm font-semibold">{item.label}</span>
                </div>
                <p className="pl-5 text-xs leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Tech Stack
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            All primitives are built for this stack. If your project uses these
            technologies, everything works out of the box.
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "Next.js 14+ (App Router)",
              "TypeScript",
              "Zustand",
              "Prisma",
              "Server Actions",
              "shadcn/ui",
              "lucide-react",
            ].map((tech) => (
              <span
                key={tech}
                className="tech-chip inline-flex items-center rounded-lg border border-border/60 bg-muted/40 px-3 py-1.5 text-sm font-medium text-foreground/70"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <Callout variant="tip" title="Ready to add your first feature?">
          <Link
            href="/docs/installation"
            className="font-medium text-brand underline underline-offset-4 transition-colors hover:text-brand/80"
          >
            Head to Installation
          </Link>{" "}
          — your first feature is one command away.
        </Callout>
      </div>
    </DocsLayout>
  );
}
