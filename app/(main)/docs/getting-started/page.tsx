import type { Metadata } from "next";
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
  Shield,
  Terminal,
} from "lucide-react";
import { OpenInAiMenu } from "@/components/open-in-ai-menu";
import { buildGettingStartedMarkdown } from "@/lib/markdown/getting-started-markdown";

export const metadata: Metadata = {
  title: "Introduction - feature101",
  description:
    "A registry of production-ready, full-stack primitives for Next.js — not just components, but complete vertical slices.",
};

export default function GettingStartedPage() {
  const markdown = buildGettingStartedMarkdown();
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
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/35 bg-brand/10 px-3 py-1 text-xs font-semibold text-brand shadow-sm">
            <Zap className="h-3 w-3" />
            Ship your first feature in 30 seconds
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="scroll-m-20 text-3xl font-bold tracking-tight">
              Introduction
            </h1>
            <OpenInAiMenu
              pagePath="/docs/getting-started"
              markdown={markdown}
            />
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground">
            A registry of production-ready, full-stack primitives for Next.js —
            not just components, but complete vertical slices: UI, hook, store,
            server action, and database model. Copy them in. You own every line.
          </p>
        </div>

        {/* Quick Start Banner */}
        <div className="rounded-xl border border-brand/30 bg-brand/8 p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-brand" />
            <h2 className="text-sm font-semibold uppercase tracking-wider text-brand">
              Quick Start
            </h2>
          </div>
          <CodeBlock code="npx feature101@latest add follow" language="bash" />
          <p className="text-sm text-muted-foreground">
            That&apos;s it. 10 files, a Prisma model, optimistic updates, and a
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
          <div className="overflow-hidden rounded-xl border bg-card">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border/50 bg-muted/30">
                    <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground" />
                    <th className="px-4 py-2.5 text-left text-sm font-semibold tracking-wider text-muted-foreground">
                      shadcn/ui
                    </th>
                    <th className="px-4 py-2.5 text-left text-sm font-semibold tracking-wider text-brand">
                      feature101
                    </th>
                  </tr>
                </thead>
                <tbody>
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
                    {
                      label: "You own the code",
                      shadcn: "✓ Yes",
                      f101: "✓ Yes",
                    },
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
                    <tr
                      key={i}
                      className="border-b border-border/30 last:border-0"
                    >
                      <td className="px-4 py-3 font-medium text-foreground/80">
                        {row.label}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {row.shadcn}
                      </td>
                      <td className="px-4 py-3 font-medium text-brand">
                        {row.f101}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
                className="space-y-3 rounded-xl border border-border/60 bg-card p-5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand/20 bg-brand/8">
                    <CheckCircle2 className="h-4 w-4 text-brand" />
                  </div>
                  <h3 className="text-sm font-semibold">{item.label}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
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
            Bring a Next.js app with these three things — feature101 installs
            everything else automatically per feature.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Next.js 14+ (App Router)", "TypeScript", "PostgreSQL"].map(
              (tech) => (
                <span
                  key={tech}
                  className="tech-chip inline-flex items-center rounded-lg border border-brand/30 bg-brand/8 px-3 py-1.5 text-sm font-medium text-brand"
                >
                  {tech}
                </span>
              ),
            )}
          </div>

          <p className="pt-2 text-sm text-muted-foreground">
            Installed automatically as needed:
          </p>
          <div className="flex flex-wrap gap-2">
            {[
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
