# LikeButton

Add like/unlike functionality to any content with optimistic updates and real-time counts.

## Prerequisites

### Required

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL (via Prisma)

### Environment Variables

Add to your `.env`:

```bash
DATABASE_URL=postgresql://user:password@localhost:5432/your-database
```

### Not Supported

- ❌ JavaScript (TypeScript only)
- ❌ MongoDB (PostgreSQL only)
- ❌ Next.js Pages Router

## Usage

```tsx
import { LikeButton } from "@/features/like";

<LikeButton userId="user_xyz" targetId="post_123" targetType="post" />;
```

## Props

| Prop           | Type                                                                 | Required | Default | Description                        |
| -------------- | -------------------------------------------------------------------- | -------- | ------- | ---------------------------------- |
| `userId`       | `string`                                                             | ✅       | —       | User ID performing the like action |
| `targetId`     | `string`                                                             | ✅       | —       | Unique ID of the content           |
| `targetType`   | `"post" \| "comment" \| "video" \| "photo" \| "product" \| "review"` | ✅       | —       | Type of content being liked        |
| `initialLiked` | `boolean`                                                            | ❌       | `false` | Start as already liked             |
| `initialCount` | `number`                                                             | ❌       | `0`     | Starting like count                |
| `showCount`    | `boolean`                                                            | ❌       | `true`  | Display like count                 |
| `className`    | `string`                                                             | ❌       | —       | Custom CSS classes for styling     |

## Examples

**On a blog post:**

```tsx
<LikeButton userId="user_xyz" targetId="post_123" targetType="post" />
```

**On a comment:**

```tsx
<LikeButton userId="user_xyz" targetId="comment_456" targetType="comment" />
```

**On a product:**

```tsx
<LikeButton userId="user_xyz" targetId="prod_789" targetType="product" />
```

**Hidden count:**

```tsx
<LikeButton
  userId="user_xyz"
  targetId="post_123"
  targetType="post"
  showCount={false}
/>
```

## How It Works

- **Optimistic updates** — the UI toggles instantly before the server responds
- **Zustand store** — like state is shared across all instances with the same `targetId`
- **Server Actions** — mutations go directly to PostgreSQL via Prisma, no API route needed
- **Auto-sync** — fetches real count from DB on mount via `getLikeStats`

## Files

```
features/like/
├── index.ts               # barrel export
├── like.actions.ts        # "use server" — toggleLike, getLikeStats
├── like.hooks.ts          # "use client" — optimistic update logic
├── like.store.ts          # "use client" — Zustand store
├── like.types.ts          # TypeScript interfaces
├── README.md
└── components/
    └── LikeButton.tsx     # "use client" — ready-to-use component

lib/
└── prisma.ts              # Prisma singleton

prisma/
└── schema.prisma          # Like model (merged on install)
```
