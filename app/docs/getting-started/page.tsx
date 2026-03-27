import { DocsLayout } from "@/components/docs-layout";
import Link from "next/link";
import { Callout } from "@/components/callout";

export default function GettingStartedPage() {
  return (
    <DocsLayout>
      <div className="space-y-8">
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

        <div>
          <h1 className="scroll-m-20 text-3xl font-bold tracking-tight">
            Introduction
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            feature101 is a collection of production-ready, full-stack
            primitives for your Next.js applications.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            What is feature101?
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Think of it as{" "}
            <Link
              href="https://ui.shadcn.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary transition-colors duration-150"
            >
              shadcn/ui
            </Link>
            , but for complete features instead of UI components. Each primitive
            includes everything you need:
          </p>
          <ul className="ml-6 list-disc space-y-2.5 text-muted-foreground">
            <li>
              <strong className="text-foreground">React Hooks</strong> — Custom
              hooks for data fetching and state management
            </li>
            <li>
              <strong className="text-foreground">Server Actions</strong> —
              Next.js server actions for mutations
            </li>
            <li>
              <strong className="text-foreground">Zustand Stores</strong> —
              Client-side state with optimistic updates
            </li>
            <li>
              <strong className="text-foreground">Prisma Models</strong> —
              DB-agnostic database schemas
            </li>
            <li>
              <strong className="text-foreground">TypeScript Types</strong> —
              Full type safety out of the box
            </li>
            <li>
              <strong className="text-foreground">Components</strong> —
              Ready-to-use React components
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Philosophy
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            <strong className="text-foreground">You own the code.</strong> When
            you add a feature, the code is copied directly into your project.
            There are no hidden dependencies, no magic abstractions. You can
            read, modify, and customize every line.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            This approach gives you full control while saving you from
            rebuilding common patterns from scratch every time.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Tech Stack
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            feature101 primitives are built for:
          </p>
          <ul className="ml-6 list-disc space-y-2 text-muted-foreground">
            <li>Next.js 14+ (App Router)</li>
            <li>TypeScript</li>
            <li>Zustand for state management</li>
            <li>Prisma (DB-agnostic ORM)</li>
            <li>Server Actions for mutations</li>
          </ul>
        </div>

        <Callout variant="tip" title="Ready to get started?">
          <Link
            href="/docs/installation"
            className="font-medium text-brand underline underline-offset-4 transition-colors hover:text-brand/80"
          >
            Install feature101
          </Link>{" "}
          and add your first feature in under 30 seconds.
        </Callout>
      </div>
    </DocsLayout>
  );
}
