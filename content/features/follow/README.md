# FollowButton

Add follow/unfollow functionality to user profiles.

## Prerequisites

### Required

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL

### Environment Variables

Add to your `.env`:

```bash
DATABASE_URL=postgresql://user:password@localhost:5432/mydb
```

### Not Supported

- ❌ JavaScript (TypeScript only)
- ❌ Next.js Pages Router

## Usage

```tsx
import { FollowButton } from "@/features/follow";

<FollowButton currentUserId="user_123" targetUserId="user_456" />;
```

## Props

| Prop                   | Type                             | Required | Description                                   |
| ---------------------- | -------------------------------- | -------- | --------------------------------------------- |
| `currentUserId`        | `string`                         | ✅       | ID of the user clicking follow                |
| `targetUserId`         | `string`                         | ✅       | ID of the user being followed                 |
| `initialIsFollowing`   | `boolean`                        | ❌       | Start as already following (default: `false`) |
| `initialFollowerCount` | `number`                         | ❌       | Starting follower count (default: `0`)        |
| `showCount`            | `boolean`                        | ❌       | Display follower count (default: `true`)      |
| `className`            | `string`                         | ❌       | Custom CSS classes for styling                |
| `onFollowChange`       | `(isFollowing: boolean) => void` | ❌       | Callback when follow state changes            |

## Examples

**Basic usage:**

```tsx
<FollowButton currentUserId="user_123" targetUserId="user_456" />
```

**With all props:**

```tsx
<FollowButton
  currentUserId="user_123"
  targetUserId="user_456"
  initialIsFollowing={true}
  initialFollowerCount={1520}
  showCount={true}
  className="my-custom-class"
  onFollowChange={(isFollowing) => console.log("Following:", isFollowing)}
/>
```

**On a user profile card:**

```tsx
<div className="profile-card">
  <img src={user.avatar} alt={user.name} />
  <h3>{user.name}</h3>
  <FollowButton currentUserId={currentUser.id} targetUserId={user.id} />
</div>
```

## Features

- ✅ Optimistic UI updates
- ✅ Real-time follower count
- ✅ PostgreSQL persistence via Prisma
- ✅ Follow/unfollow toggle
- ✅ Zustand store with rollback on error
- ✅ Customizable styling
- ✅ Callback support for analytics
