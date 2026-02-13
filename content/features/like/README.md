# LikeButton

Add like/unlike functionality to any content.

## Prerequisites

### Required

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Database**: MongoDB

### Environment Variables

Add to your `.env.local`:

```bash
MONGODB_URI=mongodb://localhost:27017/your-database
```

### Not Supported

- ❌ JavaScript (TypeScript only)
- ❌ PostgreSQL (MongoDB only)
- ❌ Next.js Pages Router

## Usage

```tsx
import { LikeButton } from "@/features/like";
<LikeButton userId="user_xyz" targetId="post_123" targetType="post" />;
```

## Props

| Prop           | Type                                                                 | Required | Description                               |
| -------------- | -------------------------------------------------------------------- | -------- | ----------------------------------------- |
| `targetType`   | `"post" \| "comment" \| "video" \| "photo" \| "product" \| "review"` | ✅       | Type of content being liked               |
| `targetId`     | `string`                                                             | ✅       | Unique ID of the content                  |
| `userId`       | `string`                                                             | ✅       | User ID performing the like action        |
| `initialLiked` | `boolean`                                                            | ❌       | Start as already liked (default: `false`) |
| `initialCount` | `number`                                                             | ❌       | Starting like count (default: `0`)        |
| `showCount`    | `boolean`                                                            | ❌       | Display like count (default: `true`)      |
| `className`    | `string`                                                             | ❌       | Custom CSS classes for styling            |

## Examples

**On a blog post:**

```tsx
<LikeButton targetType="post" targetId="post_123" userId="user_xyz" />
```

**On a comment:**

```tsx
<LikeButton targetType="comment" targetId="comment_456" userId="user_xyz" />
```

**On a product:**

```tsx
<LikeButton targetType="product" targetId="prod_789" userId="user_xyz" />
```
