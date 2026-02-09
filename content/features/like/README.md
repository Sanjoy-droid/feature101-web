# LikeButton

Add like/unlike functionality to any content.

## Usage

```tsx
import { LikeButton } from "@/features/like";

<LikeButton targetType="post" targetId="post_123" userId="user_xyz" />;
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
