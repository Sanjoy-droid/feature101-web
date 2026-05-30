# LikeButton

Add like/unlike functionality to any content with optimistic updates and real-time counts.

## Prerequisites

### Required

- **Framework**: Next.js 14+ (App Router)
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

## Setup

Replace the stub in `lib/get-current-user.ts` with your real auth provider before going to production:

```typescript
// lib/get-current-user.ts
export async function getCurrentUserId(): Promise<string> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Unauthorized");
  return session.user.id;
}
```

## Props

| Prop           | Type                                                                 | Required | Default | Description                                                                                    |
| -------------- | -------------------------------------------------------------------- | -------- | ------- | ---------------------------------------------------------------------------------------------- |
| `targetId`     | `string`                                                             | ✅       | —       | Unique ID of the content being liked                                                           |
| `targetType`   | `"post" \| "comment" \| "video" \| "photo" \| "product" \| "review"` | ✅       | —       | Type of content being liked                                                                    |
| `showCount`    | `boolean`                                                            | ❌       | `true`  | Display like count next to the button                                                          |
| `className`    | `string`                                                             | ❌       | —       | Custom CSS classes for styling                                                                 |
| `onLikeChange` | `(isLiked: boolean, count: number) => void`                          | ❌       | —       | Callback fired with real server result on confirm only. Never fires on optimistic or rollback. |

> `currentUserId` is intentionally not a prop. It is resolved server-side inside the action via `lib/get-current-user.ts`. Passing it as a prop would expose it to the client and open the action to spoofing attacks.

## Examples

**On a blog post:**

```tsx
<LikeButton targetId="post_123" targetType="post" />
```

**On a comment:**

```tsx
<LikeButton targetId="comment_456" targetType="comment" />
```

**On a product:**

```tsx
<LikeButton targetId="prod_789" targetType="product" />
```

**Hidden count:**

```tsx
<LikeButton targetId="post_123" targetType="post" showCount={false} />
```

**With callback:**

```tsx
<LikeButton
  targetId="post_123"
  targetType="post"
  onLikeChange={(isLiked, count) => console.log(isLiked, count)}
/>
```

## Custom UI

Need full control? Use the hook directly:

```tsx
import { useLike } from "@/features/like";

const { isLiked, likeCount, isLoading, isFetching, error, toggleLike } =
  useLike({
    targetId: "post_123",
    targetType: "post",
    onLikeChange: (isLiked, count) => console.log(isLiked, count),
  });
```

## How It Works

- **Optimistic updates** — UI toggles instantly before the server responds
- **Rollback on failure** — if the action throws, the store reverts to the pre-click snapshot
- **Zustand store** — like state is shared across all instances with the same `targetId` + `targetType`
- **Server Actions** — mutations go directly to PostgreSQL via Prisma, no API route needed
- **Auto-sync** — fetches real state from DB on mount, skipped if already cached in the store
- **Polymorphic** — one primitive covers posts, comments, videos, photos, products, and reviews
