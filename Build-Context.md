# feature101 — Build Context

## What is feature101?

A **shadcn/ui-inspired CLI tool for full-stack features** — not UI components. Developers run one command and get a complete, production-ready vertical slice dropped into their Next.js project. They own every line of code — nothing is a black-box runtime dependency.

**Tagline:** "Full-stack features. Copy. Paste. Ship.

---

## Core Philosophy

- **You own the code** — files are copied in, not installed as a package

- **Zero magic** — no hidden abstractions, every line is readable and editable

- **shadcn/ui native** — features are built on shadcn/ui components; CLI installs them automatically

- **Prisma-first, DB-flexible** — features ship with PostgreSQL as the default opinion. Swap the `datasource` in `schema.prisma` for MySQL, SQLite, or any Prisma-supported DB after install.

- **Full vertical slice** — every primitive ships: Component + Hook + Zustand Store + Server Action + Prisma Model + Types

- **One command → ship** — from zero to working feature in \~30 seconds

- **Vercel-native** — all primitives run on serverless. Real-time/WebSocket features are out of scope by design.

---

## Tech Stack (for generated primitives)

- **Next.js 14+** (App Router)

- **TypeScript**

- **Zustand** — client state + optimistic updates

- **Prisma** — ORM (PostgreSQL default)

- **Server Actions** — mutations (`"use server"`)

- **shadcn/ui** — UI primitives, auto-installed per feature

- **lucide-react** — icons

---

## FeatureConfig Schema

```typescript
export interface FeatureConfig {
  slug: string; // e.g. "follow"
  name: string; // e.g. "Follow"
  description: string; // short description shown in registry
  category: Category | string; // e.g. "engagement", "ecommerce", "booking"
  premium?: boolean; // gates feature behind a license key
  dependencies?: string[]; // npm runtime deps
  devDependencies?: string[]; // npm dev deps
  shadcnComponents?: string[]; // shadcn/ui components auto-installed
  postInstall?: string[]; // instructions shown after install
  isNew?: boolean; // badge shown in registry
  props?: PropDefinition[]; // component props
}
```

---

## Registry JSON Format

> **For AI collaborators:** The registry JSON below is the CLI's internal packaging format — it is **not** what you should produce. When asked to build a feature, produce the **actual source files** (`.ts`, `.tsx`, `.prisma`, etc.) as individual files. The registry JSON wrapping is handled separately by the CLI pipeline.

When a user runs `npx feature101@latest add &lt;slug&gt;`, the CLI resolves a registry JSON entry for that feature. This is the canonical format — it contains everything needed to scaffold the feature: metadata, deps, and the full inlined content of every file to be written.

```json
{
  "slug": "follow",
  "name": "Follow",
  "description": "Add follow/unfollow functionality to user profiles.",
  "dependencies": [
    "@prisma/client",
    "@prisma/adapter-pg",
    "pg",
    "dotenv",
    "zustand"
  ],
  "devDependencies": ["prisma", "@types/pg"],
  "shadcnComponents": ["button"],
  "postInstall": [
    "Ensure DATABASE_URL is set in your .env file",
    "Import: import { FollowButton } from '@/features/follow'",
    "Usage: <FollowButton currentUserId=\"user_123\" targetUserId=\"user_xyz\" />"
  ],
  "files": [
    { "path": "components/FollowButton.tsx", "content": "..." },
    { "path": "follow.actions.ts", "content": "..." },
    { "path": "follow.hooks.tsx", "content": "..." },
    { "path": "follow.store.ts", "content": "..." },
    { "path": "follow.types.ts", "content": "..." },
    { "path": "index.ts", "content": "..." },
    { "path": "lib/prisma.ts", "content": "..." },
    { "path": "prisma/schema.prisma", "content": "..." },
    { "path": "prisma.config.ts", "content": "..." }
  ]
}
```

Key points about the `files` array:

- All paths are **relative to `features/[slug]/`** except `lib/prisma.ts`, `prisma/schema.prisma`, and `prisma.config.ts` which are **project-root level**

- File content is inlined as strings — the CLI writes them directly, no templating engine

- The Prisma singleton lives at `lib/prisma.ts` and imports from `../generated/prisma/client` (Prisma v7 output path)

- `schema.prisma` ships with `provider = "postgresql"` as the default datasource

---

## Reference Feature: `follow`

### CLI Command

```bash
npx feature101@latest add follow
```

### Generated File Structure

```
features/follow/
├── index.ts                  # barrel — exports FollowButton, hook, actions, store, types
├── follow.actions.ts         # "use server" — toggleFollow, getFollowStatus, getFollowStats
├── follow.hooks.tsx          # "use client" — optimistic update logic
├── follow.store.ts           # "use client" — Zustand store with optimistic toggle + rollback
├── follow.types.ts           # TypeScript interfaces
└── components/
    └── FollowButton.tsx      # "use client" — ready-to-use component

lib/
└── prisma.ts                 # Prisma singleton (shared across features)

prisma/
└── schema.prisma             # CLI merges Follow model block into this

prisma.config.ts              # Prisma config using dotenv/config + env()
```

> **Note:** The file count above is specific to `follow`. Each feature ships however many files it actually needs — don't treat the count as a hard rule.

### Usage After Install

```tsx
import { FollowButton } from "@/features/follow";

<FollowButton
  currentUserId="user_123"
  targetUserId="user_xyz"
  initialIsFollowing={false}
  initialFollowerCount={23}
  showCount={true}
  onFollowChange={(isFollowing) => console.log(isFollowing)}
/>;
```

### Props

| Prop                   | Type                                | Required | Description                              |
| ---------------------- | ----------------------------------- | -------- | ---------------------------------------- |
| `currentUserId`        | `string`                            | ✅       | ID of the user clicking follow           |
| `targetUserId`         | `string`                            | ✅       | ID of the user being followed            |
| `initialIsFollowing`   | `boolean`                           | —        | Start as already following               |
| `initialFollowerCount` | `number`                            | —        | Starting follower count                  |
| `showCount`            | `boolean`                           | —        | Display follower count next to button    |
| `className`            | `string`                            | —        | Custom CSS classes                       |
| `onFollowChange`       | `(isFollowing: boolean) =&gt; void` | —        | Callback fired when follow state changes |

### Database Note

The CLI always runs `npx prisma generate` automatically after install (using a placeholder `DATABASE_URL` if yours isn't set yet).

For the database sync, the CLI detects your setup and runs the appropriate command:

| Situation                                     | Command run automatically                  |
| --------------------------------------------- | ------------------------------------------ |
| Fresh project (no `prisma/migrations` folder) | `npx prisma migrate dev --name init`       |
| Existing project (migrations folder detected) | `npx prisma migrate dev --name add_follow` |

Both commands require `DATABASE_URL` to be set in `.env`. If it's missing, the CLI will skip the sync and tell you exactly what to run manually:

```bash
# Fresh project
npx prisma migrate dev --name init

# Existing project
npx prisma migrate dev --name add_follow
```

> ⚠️ Skipping this will cause a runtime crash: `table does not exist`.

---

## Anatomy of Every Feature

Each primitive is a complete vertical slice — from UI down to the database.

| Layer         | File naming convention  | Example (`follow`)            | Directive      |
| ------------- | ----------------------- | ----------------------------- | -------------- |
| Component     | `components/[Name].tsx` | `components/FollowButton.tsx` | `"use client"` |
| Hook          | `[slug].hooks.tsx`      | `follow.hooks.tsx`            | `"use client"` |
| Zustand Store | `[slug].store.ts`       | `follow.store.ts`             | `"use client"` |
| Server Action | `[slug].actions.ts`     | `follow.actions.ts`           | `"use server"` |
| Prisma Model  | `prisma/schema.prisma`  | merged block                  | —              |
| Types         | `[slug].types.ts`       | `follow.types.ts`             | —              |
| Barrel        | `index.ts`              | `index.ts`                    | —              |

Not every feature needs every layer. Add only what the feature actually requires.

---

## Conventions Every Feature Must Follow

### Store shape

Every Zustand store must expose this base interface:

```typescript
interface [Slug]State {
  isLoading: boolean;
  error: string | null;
  // feature-specific state below
}
```

### Hook shape

Every hook must handle optimistic updates: apply the local state change immediately, call the Server Action, and roll back on failure.

### Barrel exports

`index.ts` must export:

1. The main component — for most users

2. The hook — for users building custom UI

3. Actions — for users who need raw server functions

4. The store — for advanced use cases

5. All types from `[slug].types.ts` — for TypeScript consumers

```typescript
export { FollowButton } from "./components/FollowButton";
export { useFollow } from "./follow.hooks";
export {
  toggleFollow,
  getFollowStatus,
  getFollowStats,
} from "./follow.actions";
export { default as useFollowStore } from "./follow.store";
export type {
  Follow,
  FollowButtonProps,
  FollowStats,
  FollowState,
} from "./follow.types";
```

---

## CLI Conflict Handling

These rules apply when a file already exists in the user's project:

| File                   | Strategy                                                              |
| ---------------------- | --------------------------------------------------------------------- |
| `lib/prisma.ts`        | Skip if exists — never overwrite the Prisma singleton                 |
| `prisma/schema.prisma` | Merge — append the new model block; skip if model name already exists |
| `prisma.config.ts`     | Skip if exists                                                        |
| `features/[slug]/**`   | Prompt user — overwrite or skip (never silent overwrite)              |

---

## shadcn/ui Integration

Features declare which shadcn components they need via `shadcnComponents` in their config. The CLI auto-runs:

```bash
npx shadcn@latest add [component]
```

Planned components across the registry: `button`, `badge`, `avatar`, `dialog`, `dropdown-menu`, `tabs`, `card`, `skeleton`.

---

## Available Features

### Live (2)

| Slug     | Category   | Key difference from `follow`                        | Status  |
| -------- | ---------- | --------------------------------------------------- | ------- |
| `like`   | Engagement | Single boolean toggle, no count relationship needed | ✅ Live |
| `follow` | Engagement | Bidirectional relationship, exposes follower count  | ✅ Live |

---

## P0 Primitives Roadmap

| Category                    | Primitives                                                                                                    |
| --------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Social**                  | like, follow, post-create, comment-create, feed-pagination, notification-list                                 |
| **Ecommerce**               | product-list, product-detail, cart-add, cart-get, checkout-create-order, order-history                        |
| **Booking**                 | availability-search, date-time-select, booking-create, booking-cancel, booking-history                        |
| **Productivity**            | task-create, task-update, task-complete-toggle, drag-drop-reorder, filter-tasks, assign-user, comment-on-task |
| **Inbox (Async Messaging)** | send-message, message-list, mark-read, react-to-message, media-upload                                         |
| **Video**                   | video-list, video-play, watchlist-add/remove, watch-history, search-videos                                    |
| **Universal**               | upload-file, search, pagination, filter, sort                                                                 |

> **Note on Inbox:** These are async messaging patterns — no real-time delivery. For live push, pair with Pusher or Supabase Realtime. feature101 does not ship that integration. `typing-indicator` is not in scope. The `category` field for all Inbox features is `"inbox"`.

---

## Target Audience

- Next.js developers who ship fast

- Indie hackers, startup engineers, freelancers

- Anyone tired of rebuilding the same patterns from scratch on every project

---

## Key Metrics (per feature)

- Files generated: as many as the feature needs, no more

- \~250 lines of production code

- \~2 hours of boilerplate saved

- \~30 seconds from zero to working

- No new black-box abstractions — all generated code is yours to read and edit
