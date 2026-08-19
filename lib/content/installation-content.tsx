import type { ReactNode } from "react";
import { Layers, Package, Terminal, GitMerge, Database } from "lucide-react";
import type { ProcessStep } from "@/components/docs/process-steps";
import type { FileTreeEntry } from "@/components/docs/file-tree";

export const prerequisites = [
  "Next.js 14+ with App Router enabled",
  "TypeScript configured in your project",
  "A PostgreSQL database with a connection string",
];

export const installSteps: ProcessStep[] = [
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

export const fileTreeEntries: FileTreeEntry[] = [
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

const code = (text: string) => (
  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs text-brand">
    {text}
  </code>
);
const codeMuted = (text: string) => (
  <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">{text}</code>
);

export const manualSteps: ReactNode[] = [
  <>
    Copy all files from the Code tab into {code("features/[slug]/")} in your
    project
  </>,
  <>
    Install the npm deps listed at the top of the feature page:{" "}
    {code("npm install [deps]")}
  </>,
  <>
    If the feature uses shadcn/ui, run{" "}
    {code("npx shadcn@latest add [component]")}. If shadcn/ui isn&apos;t
    initialized yet, run {code("npx shadcn@latest init -b base -p vega")} first
  </>,
  <>Copy the Prisma model block into {code("prisma/schema.prisma")}</>,
  <>
    Run {code("npx prisma generate")} then {code("npx prisma migrate dev")} to
    sync your schema
  </>,
];

export interface TroubleshootEntry {
  error: string;
  cause: ReactNode;
  fix: ReactNode;
}

export const troubleshootEntries: TroubleshootEntry[] = [
  {
    error: "Error: table does not exist",
    cause: (
      <>
        {codeMuted("DATABASE_URL")} wasn&apos;t set when the CLI ran, so{" "}
        {codeMuted("prisma migrate dev")} was skipped.
      </>
    ),
    fix: (
      <>
        Add {code("DATABASE_URL")} to {code(".env")}, then run{" "}
        {code("npx prisma migrate dev")}.
      </>
    ),
  },
  {
    error: "shadcn components look unstyled or use the wrong primitives",
    cause: (
      <>
        shadcn/ui was already initialized in this project before you started
        using feature101 — with Radix instead of Base UI, or without the Vega
        preset — so newly added components don&apos;t match.
      </>
    ),
    fix: (
      <>
        The CLI only bootstraps shadcn/ui automatically when{" "}
        {codeMuted("components.json")} doesn&apos;t exist yet. To switch an
        existing setup to Base UI + Vega, re-run{" "}
        {code("npx shadcn@latest init -y -b base -p vega")} manually.
      </>
    ),
  },
  {
    error: "prisma: command not found",
    cause: "The prisma dev dependency wasn't installed correctly.",
    fix: (
      <>
        Run {code("npm install -D prisma")}, then {code("npx prisma generate")}{" "}
        and {code("npx prisma migrate dev")}.
      </>
    ),
  },
  {
    error: "Cannot find module '@/features/follow'",
    cause: (
      <>
        Your {codeMuted("tsconfig.json")} doesn&apos;t have the{" "}
        {codeMuted("@/*")} path alias configured.
      </>
    ),
    fix: (
      <>
        Add {code('"@/*": ["./*"]')} to the {code("paths")} section of your{" "}
        {code("tsconfig.json")}.
      </>
    ),
  },
];
