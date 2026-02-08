# Like Feature

Add like/heart functionality to any content in your application.

## Features

- Toggle like on any content (posts, comments, etc.)
- Real-time like counts
- Optimistic updates for instant feedback
- Zustand-powered state management
- MongoDB persistence

## Installation

```bash
npx feature101@latest add like
```

## Usage

### Basic Usage

```tsx
import { LikeButton } from "@/features/like";

export default function PostPage() {
  return (
    <LikeButton
      userId="user_123"
      targetType="post"
      targetId="post_456"
    />
  );
}
```

### With Custom Styling

```tsx
<LikeButton
  userId="user_123"
  targetType="post"
  targetId="post_456"
  className="bg-red-50 hover:bg-red-100"
  showCount={false}
/>
```

### Using the Hook Directly

```tsx
import { useLike } from "@/features/like";

export default function CustomLikeUI({ postId }: { postId: string }) {
  const { count, isLiked, toggle, isLoading } = useLike({
    userId: "user_123",
    targetType: "post",
    targetId: postId,
  });

  return (
    <div>
      <button onClick={toggle} disabled={isLoading}>
        {isLiked ? "Unlike" : "Like"}
      </button>
      <span>{count} likes</span>
    </div>
  );
}
```

## API Route

Create an API route to fetch like stats:

```ts
// app/api/likes/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getLikeStats } from "@/features/like/like.actions";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const targetType = searchParams.get("targetType");
  const targetId = searchParams.get("targetId");
  const userId = searchParams.get("userId");

  if (!targetType || !targetId) {
    return NextResponse.json(
      { error: "Missing required parameters" },
      { status: 400 }
    );
  }

  const stats = await getLikeStats(targetType, targetId, userId || undefined);
  return NextResponse.json(stats);
}
```

## Props

### LikeButton

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `userId` | `string` | - | Current user's ID (required for interaction) |
| `targetType` | `string` | - | Type of content being liked (e.g., "post", "comment") |
| `targetId` | `string` | - | ID of the content being liked |
| `className` | `string` | - | Additional CSS classes |
| `showCount` | `boolean` | `true` | Whether to display the like count |

## Database Schema

The Like model stores:

- `userId` - The user who liked
- `targetType` - Type of liked content
- `targetId` - ID of liked content
- `createdAt` - Timestamp

Indexed for efficient queries on target and user lookups.
