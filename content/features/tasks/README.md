# TaskList

Add a full task management experience to your Next.js app — create, complete, edit, and delete tasks with optimistic UI updates and PostgreSQL persistence.

## Prerequisites

### Required

- **Framework**: Next.js 14+ (App Router)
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
- ❌ MySQL / SQLite (PostgreSQL only, swap `datasource` in `schema.prisma` after install)

---

## Usage

```tsx
import { TaskList } from "@/features/tasks";

<TaskList currentUserId="user_123" />;
```

## Props

| Prop            | Type     | Required | Default                          | Description                              |
| --------------- | -------- | -------- | -------------------------------- | ---------------------------------------- |
| `currentUserId` | `string` | ✅       | —                                | ID of the user whose tasks are displayed |
| `className`     | `string` | ❌       | —                                | Custom CSS classes for the container     |
| `emptyMessage`  | `string` | ❌       | `"No tasks yet. Add one below."` | Message shown when no tasks exist        |

## Examples

**Basic usage:**

```tsx
<TaskList currentUserId="user_123" />
```

**With custom empty message:**

```tsx
<TaskList
  currentUserId="user_123"
  emptyMessage="Nothing here yet — add your first task below."
/>
```

**With custom styling:**

```tsx
<TaskList currentUserId="user_123" className="px-4 py-6" />
```

**Building a custom UI with the hook:**

```tsx
import { useTasks } from "@/features/tasks";

export function MyCustomTaskUI({ userId }: { userId: string }) {
  const { tasks, isLoading, create, toggle, remove } = useTasks(userId);

  return (
    <div>
      {tasks.map((task) => (
        <div key={task.id}>
          <input
            type="checkbox"
            checked={task.isCompleted}
            onChange={() => toggle(task.id, !task.isCompleted)}
          />
          <span>{task.title}</span>
          <button onClick={() => remove(task.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
```

---

## Features

- ✅ Optimistic UI — every action feels instant, rolls back on failure
- ✅ Create tasks with optional description
- ✅ Inline edit — click pencil icon to edit title and description
- ✅ Toggle complete — tasks move to a collapsible completed section
- ✅ Delete tasks
- ✅ Stale-while-revalidate — cached data shows instantly on return visits, silently refreshes in background
- ✅ PostgreSQL persistence via Prisma
- ✅ Zustand store with optimistic rollback on error
- ✅ Keyboard support — `Enter` to submit, `Escape` to cancel
- ✅ Skeleton loading state on first load
- ✅ Empty state with customizable message

---

## File Structure

```
features/tasks/
├── index.ts                      # barrel — main entry point
├── tasks.actions.ts              # "use server" — getTasks, createTask, updateTask, toggleTaskComplete, deleteTask
├── tasks.hooks.tsx               # "use client" — useTasks hook with optimistic updates
├── tasks.store.ts                # "use client" — Zustand store
├── tasks.types.ts                # TypeScript interfaces
└── components/
    ├── TaskList.tsx              # "use client" — main drop-in component
    ├── TaskItem.tsx              # "use client" — individual task row
    └── TaskCreateInput.tsx       # "use client" — create task form

lib/
└── prisma.ts                     # Prisma singleton (shared across features)

prisma/
└── schema.prisma                 # CLI merges Task model block into this

prisma.config.ts                  # Prisma config
```

---

## Exports

```ts
// Main component — most users only need this
import { TaskList } from "@/features/tasks";

// Individual components — for custom layouts
import { TaskItem, TaskCreateInput } from "@/features/tasks";

// Hook — for custom UI built on top of the same data layer
import { useTasks } from "@/features/tasks";

// Server actions — for advanced use cases
import {
  getTasks,
  createTask,
  updateTask,
  toggleTaskComplete,
  deleteTask,
} from "@/features/tasks";

// Store — for reading task state outside of components
import { useTasksStore } from "@/features/tasks";

// Types
import type {
  Task,
  TasksState,
  TaskListProps,
  TaskItemProps,
  TaskCreateInputProps,
} from "@/features/tasks";
```

---

## Database

The CLI merges this model into your `prisma/schema.prisma`:

```prisma
model Task {
  id          String   @id @default(cuid())
  title       String
  description String?
  userId      String
  isCompleted Boolean  @default(false)
  order       Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([userId, order])
}
```

> ⚠️ Skipping `prisma migrate dev` will cause a runtime crash: `table does not exist`.

---

## Auth Note

`userId` is passed as a prop and trusted as-is. Before shipping to production, replace it with a server-side session lookup inside each server action and remove the `userId` param. The `where: { id, userId }` scope is already in place — just feed it from the session instead of from props.
