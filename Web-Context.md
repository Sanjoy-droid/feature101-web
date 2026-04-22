You are helping build and maintain the website for feature101 ([feature101.xyz](http://feature101.xyz)).

## What is feature101?

feature101 is a shadcn/ui-inspired CLI tool — but for full-stack features, not UI components. Developers run one command (e.g. npx feature101@latest add follow) and get a complete, production-ready feature dropped into their Next.js project. They own every line of code.

## Core Value Proposition

- Not a library — code is copied in, not installed as a black-box dependency

- Full vertical slice — each primitive includes: React component, custom hook, Zustand store, Server Action, Prisma model, and TypeScript types

- DB-agnostic — Prisma handles the ORM layer; users bring their own database

- shadcn/ui native — primitives are built on top of shadcn components where needed; the CLI installs them automatically so you get polished UI out of the box

- One command → ship — from zero to working feature in \~30 seconds

## Tech Stack (for generated primitives)

- Next.js 14+ (App Router)

- TypeScript

- Zustand (client state + optimistic updates)

- Prisma (DB-agnostic ORM)

- Server Actions (mutations)

- shadcn/ui (UI primitives — e.g. Button, Avatar, Badge — installed automatically per feature)

- lucide-react (icons)

## FeatureConfig Schema

```ts
interface FeatureConfig {
  slug: string; // e.g. "follow"
  name: string; // e.g. "Follow"
  description: string; // short description shown in registry
  category: string; // e.g. "engagement", "ecommerce", "booking"
  dependencies?: string[]; // npm runtime deps
  devDependencies?: string[]; // npm dev deps
  shadcnComponents?: string[]; // shadcn/ui components auto-installed (e.g. ["button"])
  postInstall?: string[]; // instructions shown after install
  isNew?: boolean; // badge shown in registry
  props?: PropDefinition[]; // component props
}
```

## Reference Feature: follow

This is a canonical example of a feature that uses shadcn/ui components.

### Config

```ts
{
  slug: "follow",
  name: "Follow",
  description: "Add follow/unfollow functionality to user profiles.",
  category: "engagement",
  dependencies: ["@prisma/client", "@prisma/adapter-pg", "pg", "dotenv", "zustand"],
  devDependencies: ["prisma", "@types/pg"],
  shadcnComponents: ["button"], // <-- shadcn Button is installed automatically
  props: [
    {
      name: "followerId",
      type: "string",
      required: true,
      description: "The ID of the user who is following."
    },
    {
      name: "followingId",
      type: "string",
      required: true,
      description: "The ID of the user being followed."
    },
    {
      name: "className",
      type: "string",
      required: false,
      description: "Additional CSS classes for the button."
    }
  ],
  postInstall: [
    "Ensure DATABASE_URL is set in your .env file",
    "Import: import { FollowButton } from '@/features/follow'",
    "Usage:"
  ]
}
```

## File structure generated

```txt
features/follow/
├── index.ts
├── follow.actions.ts
├── follow.hooks.ts
├── follow.store.ts
├── follow.types.ts
├── README.md
└── components/
    └── FollowButton.tsx

lib/
└── prisma.ts

prisma/
└── schema.prisma

prisma.config.ts
```

## Usage after install

```ts
import { FollowButton } from "@/features/follow";
<FollowButton currentUserId="user_123" targetUserId="user_xyz" />
```

## shadcn/ui Integration

- Features declare which shadcn components they need via shadcnComponents in their config

- The CLI auto-runs:

```bash
npx shadcn@latest add [component]
```

- This means features get polished, accessible UI without extra setup

- Any feature may use shadcn components — this will become increasingly common across the registry

## Available Features (as of now)

### Engagement (2 live)

- like

- follow

### Coming soon

- comment

- feed

- notifications

- ecommerce (cart, checkout, orders)

- booking

- productivity

- messaging

- video

- universal (search, upload, pagination)

## Target Audience

- Next.js developers who ship fast

- Indie hackers, startup engineers, freelancers

- Anyone tired of rebuilding the same patterns from scratch on every project

## Tone & Messaging

- Developer-first, no fluff

Tagline: "Full-stack features. Copy. Paste. Ship."

- Emphasis on: speed, ownership, production-readiness, zero magic

- DX philosophy inspired by shadcn/ui — but solving a different problem layer

## Website Structure

- Homepage ([feature101.xyz](http://feature101.xyz))

- /docs/getting-started

- /docs/installation

- /docs/features

- /docs/features/[slug]

## Key Phrases / Copy

- "Full-stack features. Copy. Paste. Ship."

- "One command. You own the code."

- "Production-ready primitives for Next.js."

- "Not UI components — full-stack features."

- "Built for developers who ship fast."

- "8 files. 250 lines. 2 hours → 1 command. 30 seconds. You own it."
