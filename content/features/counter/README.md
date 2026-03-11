# CounterButton

Add increment/decrement counter functionality to any content.

## Prerequisites

### Required

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL (any — Neon, Supabase, Railway, Render, local)

### Environment Variables

Add to your `.env`:

```bash
DATABASE_URL="postgresql://user:pass@localhost:5432/mydb"
```

### Not Supported

- ❌ JavaScript (TypeScript only)
- ❌ MongoDB (PostgreSQL only)
- ❌ Next.js Pages Router

## Usage

```tsx
import { CounterButton } from "@/features/counter";

<CounterButton counterId="product_123" />;
```

## Props

| Prop           | Type     | Required | Description                                   |
| -------------- | -------- | -------- | --------------------------------------------- |
| `counterId`    | `string` | ✅       | Unique ID for the counter (e.g. product slug) |
| `initialCount` | `number` | ❌       | Starting count (default: `0`)                 |

## Examples

**On a product:**

```tsx
<CounterButton counterId="product_123" />
```

**On a blog post:**

```tsx
<CounterButton counterId="post_456" initialCount={10} />
```

**On a video:**

```tsx
<CounterButton counterId="video_789" />
```

## How it works

- **Optimistic updates** — UI updates instantly, rolls back on error
- **Zustand store** — shared state across multiple instances of the same `counterId`
- **Server Actions** — `increment`, `decrement`, `getCount` run on the server via Prisma
- **DB-agnostic** — swap `provider` in `prisma/schema.prisma` for MySQL or SQLite, change `DATABASE_URL` accordingly

## Database

The following model is merged into your `prisma/schema.prisma` automatically:

```prisma
model Counter {
  id        String   @id @default(cuid())
  counterId String   @unique
  count     Int      @default(0)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```
