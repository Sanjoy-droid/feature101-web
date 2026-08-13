export function buildInstallationMarkdown(): string {
  const lines: string[] = [];

  lines.push("# Installation", "");
  lines.push(
    "Get feature101 set up and add your first feature in under 30 seconds.",
    "",
  );

  lines.push("## Prerequisites", "");
  lines.push(
    "- Next.js 14+ with App Router enabled",
    "- TypeScript configured in your project",
    "- A PostgreSQL database with a connection string",
    "",
  );

  lines.push("## Initialize Your Project", "");
  lines.push(
    "Optional, but recommended before your first feature. Scaffolds the shared Prisma client, auth stub, and shadcn/ui setup every primitive depends on:",
    "",
  );
  lines.push("```bash", "npx feature101@latest init", "```", "");
  lines.push(
    "Sets up shadcn/ui (Base UI + the Vega preset), your Prisma client, and `.env.example` in one step. Skipping this is fine too — `add` bootstraps the same shared layer automatically the first time it's needed.",
    "",
  );

  lines.push("## Add a Feature", "");
  lines.push("```bash", "npx feature101@latest add follow", "```", "");
  lines.push("### What happens when you run this", "");
  lines.push(
    "1. **Copies feature files** — written into `features/follow/` in your project. You own every file immediately.",
    "2. **Installs npm dependencies** — runtime deps (`@prisma/client`, `zustand`, etc.) and dev deps (`prisma`, `@types/pg`) installed automatically.",
    "3. **Installs shadcn/ui components** — bootstraps shadcn/ui with Base UI + the Vega preset if not set up yet, then runs `npx shadcn@latest add [component]` for whatever the feature needs.",
    "4. **Merges Prisma model** — the feature's model block is appended to your existing `prisma/schema.prisma`. Existing models are untouched.",
    "5. **Generates client and syncs the database** — runs `prisma generate`, then `prisma migrate dev` if `DATABASE_URL` is set in `.env`. Skipped silently if the env var is missing.",
    "",
  );

  lines.push("## Generated File Structure", "");
  lines.push(
    "Running `npx feature101@latest add follow` creates:",
    "",
    "```",
    "features/follow/",
    "├─ index.ts                 — barrel export",
    "├─ follow.types.ts          — TypeScript interfaces",
    "├─ follow.store.ts          — Zustand store",
    "├─ follow.hooks.tsx         — optimistic updates",
    "├─ follow.actions.ts        — DB mutations",
    "└─ components/",
    "   └─ FollowButton.tsx      — ready-to-use component",
    "lib/",
    "├─ prisma.ts                — shared singleton, skipped if init already ran",
    "└─ get-current-user.ts      — trust boundary, skipped if init already ran",
    "prisma/",
    "└─ schema.prisma            — Follow model merged in",
    "prisma.config.ts            — shared, skipped if init already ran",
    "```",
    "",
  );

  lines.push("## Database Connection", "");
  lines.push(
    "Set your database connection string in `.env`:",
    "",
    "```bash",
    "DATABASE_URL=postgresql://user:password@localhost:5432/mydb",
    "```",
    "",
  );
  lines.push(
    "**PostgreSQL by default, any DB supported.** Features ship with `@prisma/adapter-pg` pre-configured for PostgreSQL. Since it's Prisma under the hood, you can adapt `prisma.config.ts` to MySQL, SQLite, MongoDB, Neon, Supabase, PlanetScale, or any other Prisma-supported database.",
    "",
  );
  lines.push(
    "**DATABASE_URL must exist before the CLI runs.** The CLI only runs `prisma migrate dev` if `DATABASE_URL` is present in `.env` at install time. If you add it after, run manually:",
    "",
    "```bash",
    "npx prisma migrate dev",
    "```",
    "",
  );

  lines.push("## Schema Merging", "");
  lines.push(
    "If you already have a `prisma/schema.prisma`, the CLI **appends** the new model block — it does not overwrite your file. Your existing models, datasource, and generator config are preserved.",
    "",
  );
  lines.push(
    "If no schema exists yet, a new one is created with the default PostgreSQL datasource config.",
    "",
  );
  lines.push(
    "Installing multiple features is safe — each model is appended independently, and the CLI won't add a model that already exists.",
    "",
  );

  lines.push("## Usage", "");
  lines.push(
    "```tsx",
    `import { FollowButton } from "@/features/follow";

export default function ProfilePage() {
  return (
    <article>
      <h1>Jane Doe</h1>
      <p>Profile content...</p>

      <FollowButton targetUserId="user_xyz" showCount={true} />

    </article>
  );
}`,
    "```",
    "",
  );

  lines.push("## Manual Installation", "");
  lines.push(
    "Prefer copy-paste? Every feature page has a Code tab with all files and syntax highlighting. To manually wire a feature:",
    "",
  );
  lines.push(
    "1. Copy all files from the Code tab into `features/[slug]/` in your project",
    "2. Install the npm deps listed at the top of the feature page: `npm install [deps]`",
    "3. If the feature uses shadcn/ui, run `npx shadcn@latest add [component]`. If shadcn/ui isn't initialized yet, run `npx shadcn@latest init -b base -p vega` first",
    "4. Copy the Prisma model block into `prisma/schema.prisma`",
    "5. Run `npx prisma generate` then `npx prisma migrate dev` to sync your schema",
    "",
  );

  lines.push("## Troubleshooting", "");
  lines.push(
    "**Error: table does not exist**",
    "Cause: `DATABASE_URL` wasn't set when the CLI ran, so `prisma migrate dev` was skipped.",
    "Fix: Add `DATABASE_URL` to `.env`, then run `npx prisma migrate dev`.",
    "",
  );
  lines.push(
    "**shadcn components look unstyled or use the wrong primitives**",
    "Cause: shadcn/ui was already initialized in this project before you started using feature101 — with Radix instead of Base UI, or without the Vega preset.",
    "Fix: The CLI only bootstraps shadcn/ui automatically when `components.json` doesn't exist yet. Re-run `npx shadcn@latest init -y -b base -p vega` manually.",
    "",
  );
  lines.push(
    "**prisma: command not found**",
    "Cause: The prisma dev dependency wasn't installed correctly.",
    "Fix: Run `npm install -D prisma`, then `npx prisma generate` and `npx prisma migrate dev`.",
    "",
  );
  lines.push(
    "**Cannot find module '@/features/follow'**",
    "Cause: Your `tsconfig.json` doesn't have the `@/*` path alias configured.",
    'Fix: Add `"@/*": ["./*"]` to the `paths` section of your `tsconfig.json`.',
    "",
  );

  return lines.join("\n");
}
