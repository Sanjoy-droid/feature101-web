import type { Metadata } from "next";
import Link from "next/link";
import { DocsLayout } from "@/components/docs-layout";
import { CodeBlock } from "@/components/code-block";
import { Callout } from "@/components/callout";
import {
  CheckCircle2,
  Terminal,
  Database,
  Package,
  Layers,
  GitMerge,
} from "lucide-react";
import { OpenInAiMenu } from "@/components/open-in-ai-menu";
import { buildInstallationMarkdown } from "@/lib/markdown/installation-markdown";
import {
  ProcessSteps,
  type ProcessStep,
} from "@/components/docs/process-steps";
import { FileTree, type FileTreeEntry } from "@/components/docs/file-tree";
import { NumberedSteps } from "@/components/docs/numbered-steps";
import { TroubleshootItem } from "@/components/docs/troubleshoot-item";

export const metadata: Metadata = {
  title: "Installation - feature101",
  description:
    "Install feature101 CLI and scaffold your first full-stack feature in 30 seconds.",
};

const prerequisites = [
  "Next.js 14+ with App Router enabled",
  "TypeScript configured in your project",
  "A PostgreSQL database with a connection string",
];

const installSteps: ProcessStep[] = [
  {
    icon: Layers,
    step: "01",
    title: "Copies feature files",
    desc: "All source files are written into features/follow/ in your project. You own every file immediately.",
  },
  {
    icon: Package,
    step: "02",
    title: "Installs npm dependencies",
    desc: "Runtime deps (@prisma/client, zustand, etc.) and dev deps (prisma, @types/pg) are installed automatically.",
  },
  {
    icon: Terminal,
    step: "03",
    title: "Installs shadcn/ui components",
    desc: "If shadcn/ui isn't set up yet, the CLI bootstraps it with Base UI + the Vega preset first. Then it runs npx shadcn@latest add [component] for whatever the feature needs.",
  },
  {
    icon: GitMerge,
    step: "04",
    title: "Merges Prisma model",
    desc: "The feature's model block is appended to your existing prisma/schema.prisma. Your existing models are untouched.",
  },
  {
    icon: Database,
    step: "05",
    title: "Generates client and syncs the database",
    desc: "Runs prisma generate, then prisma migrate dev if DATABASE_URL is set in .env. Skipped silently if the env var is missing.",
  },
];

const fileTreeEntries: FileTreeEntry[] = [
  { indent: 0, name: "features/follow/", type: "dir", label: null, tag: null },
  {
    indent: 1,
    name: "index.ts",
    type: "file",
    label: "barrel export",
    tag: null,
  },
  {
    indent: 1,
    name: "follow.types.ts",
    type: "file",
    label: "TypeScript interfaces",
    tag: "client",
  },
  {
    indent: 1,
    name: "follow.store.ts",
    type: "file",
    label: "Zustand store",
    tag: "zustand",
  },
  {
    indent: 1,
    name: "follow.hooks.tsx",
    type: "file",
    label: "optimistic updates",
    tag: "client",
  },
  {
    indent: 1,
    name: "follow.actions.ts",
    type: "file",
    label: "DB mutations",
    tag: "server",
  },
  { indent: 1, name: "components/", type: "dir", label: null, tag: null },
  {
    indent: 2,
    name: "FollowButton.tsx",
    type: "file",
    label: "ready-to-use component",
    tag: "client",
  },
  { indent: 0, name: "lib/", type: "dir", label: null, tag: null },
  {
    indent: 1,
    name: "prisma.ts",
    type: "file",
    label: "shared singleton — skipped if init already ran",
    tag: null,
  },
  {
    indent: 1,
    name: "get-current-user.ts",
    type: "file",
    label: "trust boundary — auth stub, skipped if init already ran",
    tag: null,
  },
  { indent: 0, name: "prisma/", type: "dir", label: null, tag: null },
  {
    indent: 1,
    name: "schema.prisma",
    type: "file",
    label: "Follow model merged in",
    tag: "prisma",
  },
  {
    indent: 0,
    name: "prisma.config.ts",
    type: "file",
    label: "shared — skipped if init already ran",
    tag: null,
  },
];

const manualSteps = [
  <>
    Copy all files from the Code tab into{" "}
    <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
      features/[slug]/
    </code>{" "}
    in your project
  </>,
  <>
    Install the npm deps listed at the top of the feature page:{" "}
    <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
      npm install [deps]
    </code>
  </>,
  <>
    If the feature uses shadcn/ui, run{" "}
    <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
      npx shadcn@latest add [component]
    </code>
    . If shadcn/ui isn&apos;t initialized yet, run{" "}
    <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
      npx shadcn@latest init -b base -p vega
    </code>{" "}
    first
  </>,
  <>
    Copy the Prisma model block into{" "}
    <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
      prisma/schema.prisma
    </code>
  </>,
  <>
    Run{" "}
    <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
      npx prisma generate
    </code>{" "}
    then{" "}
    <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
      npx prisma migrate dev
    </code>{" "}
    to sync your schema
  </>,
];

export default function InstallationPage() {
  const markdown = buildInstallationMarkdown();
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
          <span className="font-medium text-foreground">Installation</span>
        </nav>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="scroll-m-20 text-3xl font-bold tracking-tight">
              Installation
            </h1>
            <OpenInAiMenu pagePath="/docs/installation" markdown={markdown} />
          </div>
          <p className="mt-2 text-lg text-muted-foreground">
            Get feature101 set up and add your first feature in under 30
            seconds.
          </p>
        </div>

        {/* Prerequisites */}
        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Prerequisites
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            feature101 works inside any existing Next.js project. Make sure you
            have:
          </p>
          <div className="space-y-2">
            {prerequisites.map((req) => (
              <div
                key={req}
                className="flex items-center gap-3 rounded-lg border border-border/50 bg-card p-3.5"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" />
                <span className="text-sm font-medium">{req}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Initialize Your Project */}
        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Initialize Your Project
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Optional, but recommended before your first feature. This scaffolds
            the shared Prisma client, auth stub, and shadcn/ui setup every
            primitive depends on:
          </p>
          <CodeBlock code="npx feature101@latest init" language="bash" />
          <p className="text-sm text-muted-foreground">
            Sets up shadcn/ui (Base UI + the Vega preset), your Prisma client,
            and <code>.env.example</code> in one step. Skipping this is fine too
            — <code>add</code> bootstraps the same shared layer automatically
            the first time it&apos;s needed.
          </p>
        </div>

        {/* Add a Feature */}
        <div className="space-y-6">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Add a Feature
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Run the CLI with the feature slug you want to install:
          </p>
          <CodeBlock code="npx feature101@latest add follow" language="bash" />

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              What happens when you run this
            </h3>
            <ProcessSteps steps={installSteps} />
          </div>
        </div>

        {/* Generated File Structure */}
        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Generated File Structure
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Running{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-brand">
              npx feature101@latest add follow
            </code>{" "}
            creates this complete file structure in your project:
          </p>
          <FileTree title="Generated output" entries={fileTreeEntries} />
        </div>

        {/* Database Connection */}
        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Database Connection
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Set your database connection string in{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-brand">
              .env
            </code>
            :
          </p>
          <CodeBlock
            code="DATABASE_URL=postgresql://user:password@localhost:5432/mydb"
            language="bash"
          />
          <Callout
            variant="info"
            title="PostgreSQL by default, any DB supported"
          >
            Features ship with <code>@prisma/adapter-pg</code> pre-configured
            for PostgreSQL. Since it&apos;s Prisma under the hood, you can adapt{" "}
            <code>prisma.config.ts</code> to MySQL, SQLite, MongoDB, Neon,
            Supabase, PlanetScale, or any other Prisma-supported database.
          </Callout>
          <Callout
            variant="warning"
            title="DATABASE_URL must exist before the CLI runs"
          >
            The CLI only runs <code>prisma migrate dev</code> if{" "}
            <code>DATABASE_URL</code> is present in <code>.env</code> at install
            time. If you add it after, run manually — or your app will throw{" "}
            <code>table does not exist</code> at runtime:
            <CodeBlock code="npx prisma migrate dev" language="bash" />
          </Callout>
        </div>

        {/* Schema Merging */}
        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Schema Merging
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            If you already have a{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-brand">
              prisma/schema.prisma
            </code>
            , the CLI <strong className="text-foreground">appends</strong> the
            new model block — it does not overwrite your file. Your existing
            models, datasource, and generator config are preserved.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            If no schema exists yet, a new one is created with the default
            PostgreSQL datasource config.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Installing multiple features is safe — each model is appended
            independently, and the CLI won&apos;t add a model that already
            exists.
          </p>
        </div>

        {/* Usage */}
        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Usage
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Import the component from the feature&apos;s barrel export and drop
            it anywhere in your app:
          </p>
          <CodeBlock
            code={`import { FollowButton } from "@/features/follow";

export default function ProfilePage() {
  return (
    <article>
      <h1>Jane Doe</h1>
      <p>Profile content...</p>

      <FollowButton targetUserId="user_xyz" showCount={true} />

    </article>
  );
}`}
            language="tsx"
          />
        </div>

        {/* Manual Installation */}
        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Manual Installation
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Prefer copy-paste? Every feature page has a Code tab with all files
            and syntax highlighting. To manually wire a feature:
          </p>
          <NumberedSteps steps={manualSteps} />
        </div>

        {/* Troubleshooting */}
        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Troubleshooting
          </h2>
          <div className="space-y-3">
            <TroubleshootItem
              error="Error: table does not exist"
              cause={
                <>
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
                    DATABASE_URL
                  </code>{" "}
                  wasn&apos;t set when the CLI ran, so{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
                    prisma migrate dev
                  </code>{" "}
                  was skipped.
                </>
              }
              fix={
                <>
                  Add{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
                    DATABASE_URL
                  </code>{" "}
                  to{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
                    .env
                  </code>
                  , then run{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
                    npx prisma migrate dev
                  </code>
                  .
                </>
              }
            />

            <TroubleshootItem
              error="shadcn components look unstyled or use the wrong primitives"
              cause={
                <>
                  shadcn/ui was already initialized in this project before you
                  started using feature101 — with Radix instead of Base UI, or
                  without the Vega preset — so newly added components don&apos;t
                  match.
                </>
              }
              fix={
                <>
                  The CLI only bootstraps shadcn/ui automatically when{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
                    components.json
                  </code>{" "}
                  doesn&apos;t exist yet. To switch an existing setup to Base UI
                  + Vega, re-run{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
                    npx shadcn@latest init -y -b base -p vega
                  </code>{" "}
                  manually.
                </>
              }
            />

            <TroubleshootItem
              error="prisma: command not found"
              cause="The prisma dev dependency wasn't installed correctly."
              fix={
                <>
                  Run{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
                    npm install -D prisma
                  </code>
                  , then{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
                    npx prisma generate
                  </code>{" "}
                  and{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
                    npx prisma migrate dev
                  </code>
                  .
                </>
              }
            />

            <TroubleshootItem
              error="Cannot find module '@/features/follow'"
              cause={
                <>
                  Your{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
                    tsconfig.json
                  </code>{" "}
                  doesn&apos;t have the{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
                    @/*
                  </code>{" "}
                  path alias configured.
                </>
              }
              fix={
                <>
                  Add{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
                    &quot;@/*&quot;: [&quot;./*&quot;]
                  </code>{" "}
                  to the{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
                    paths
                  </code>{" "}
                  section of your{" "}
                  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
                    tsconfig.json
                  </code>
                  .
                </>
              }
            />
          </div>
        </div>

        <Callout variant="tip" title="Ready to browse features?">
          <Link
            href="/docs/features"
            className="font-medium text-brand underline underline-offset-4 transition-colors hover:text-brand/80"
          >
            Browse the feature registry
          </Link>{" "}
          — pick your next primitive and ship it in 30 seconds.
        </Callout>
      </div>
    </DocsLayout>
  );
}
