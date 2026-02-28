import { DocsLayout } from "@/components/docs-layout";
import Link from "next/link";

export default function GettingStartedPage() {
  return (
    <DocsLayout>
      <div className="space-y-8">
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
          <h2 className="scroll-m-20 border-b border-emerald/15 pb-2 text-2xl font-semibold tracking-tight">
            What is feature101?
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Think of it as shadcn/ui, but for complete features instead of UI
            components. Each primitive includes everything you need:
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
              <strong className="text-foreground">MongoDB Schemas</strong> —
              Database models ready to use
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
          <h2 className="scroll-m-20 border-b border-emerald/15 pb-2 text-2xl font-semibold tracking-tight">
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
          <h2 className="scroll-m-20 border-b border-emerald/15 pb-2 text-2xl font-semibold tracking-tight">
            Tech Stack
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            feature101 primitives are built for:
          </p>
          <ul className="ml-6 list-disc space-y-2 text-muted-foreground">
            <li>Next.js 14+ (App Router)</li>
            <li>TypeScript</li>
            <li>Zustand for state management</li>
            <li>MongoDB with Mongoose</li>
            <li>Server Actions for mutations</li>
            <li>Axios for data fetching</li>
          </ul>
        </div>

        <div className="rounded-xl border border-emerald/20 bg-emerald/5 p-5">
          <p className="text-sm text-muted-foreground">
            Ready to get started?{" "}
            <Link
              href="/docs/installation"
              className="font-medium text-emerald underline underline-offset-4 transition-colors hover:text-emerald/80"
            >
              Install feature101
            </Link>{" "}
            and add your first feature.
          </p>
        </div>
      </div>
    </DocsLayout>
  );
}
