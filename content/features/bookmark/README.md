# Bookmark

Add bookmark/save functionality to any content. Users can save items to their personal collection.

## Usage

```tsx
import { BookmarkButton } from "@/features/bookmark";

<BookmarkButton userId="user_123" targetId="post_456" targetType="post" />;
```

## Props

| Prop              | Type    | Required | Default |
| ----------------- | ------- | -------- | ------- |
| userId            | string  | ✓        | —       |
| targetId          | string  | ✓        | —       |
| targetType        | string  | ✓        | —       |
| initialBookmarked | boolean | ✗        | false   |
| className         | string  | ✗        | —       |
