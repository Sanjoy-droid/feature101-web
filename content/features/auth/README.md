# Auth

Email/password authentication with session management for Next.js App Router. Ships a login form, signup form, logout button, and a visual guide page — plus the primitives to protect any page, layout, or server action.

## Prerequisites

### Required

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma

### Environment Variables

Add to your `.env`:

```bash
DATABASE_URL=postgresql://user:password@localhost:5432/mydb
BETTER_AUTH_SECRET=your-secret-here        # openssl rand -base64 32
BETTER_AUTH_URL=http://localhost:3000      # your app's base URL
```

### Not Supported

- ❌ JavaScript (TypeScript only)
- ❌ Next.js Pages Router
- ❌ Real-time / WebSocket session sync

## Server Primitives

Import from `@/features/auth` in any file **without** a `"use client"` directive — pages, layouts, server actions.

### `requireSession()`

Hard guard — throws if the user is not logged in. Catch it and redirect. Use on any page or server action that must be protected.

```ts
import { requireSession } from "@/features/auth";

const session = await requireSession();
// throws if not authed — catch and redirect
session.user.id;
session.user.name;
session.user.email;
```

**In a server action:**

```ts
"use server";
import { requireSession } from "@/features/auth";

export async function deletePost(postId: string) {
  const session = await requireSession(); // throws → 401 if not authed
  // safe to proceed — user is guaranteed logged in
  await db.post.delete({ where: { id: postId, authorId: session.user.id } });
}
```

### `getOptionalSession()`

Soft guard — returns the session or `null`. Never throws. Use when a page works for both guests and logged-in users.

```ts
import { getOptionalSession } from "@/features/auth";

const session = await getOptionalSession();
// → null if not authed, no throw
if (!session) return <GuestView />;
// session.user.name available
```

---

## Client Primitive — `useAuth()`

Use in any `"use client"` component. Gives you reactive session state — re-renders automatically when the user signs in or out.

> **Never** call `requireSession()` or `getOptionalSession()` from a client component. `useAuth()` is the client equivalent.

```tsx
"use client";
import { useAuth } from "@/features/auth";

const {
  // Session
  user, // User | null
  session, // Session | null
  isAuthenticated, // boolean
  isSessionPending, // true on first render while session resolves from cookie

  // Actions
  signIn, // (credentials: SignInCredentials) => Promise<void>
  signUp, // (credentials: SignUpCredentials & { confirmPassword: string }) => Promise<void>
  signOut, // () => Promise<void>
  clearErrors, // () => void

  // State
  isLoading, // true while any action is in-flight

  // Errors
  error, // string | null — general / server-level error
  signInFieldErrors, // { email?: string; password?: string }
  signUpFieldErrors, // { name?: string; email?: string; password?: string; confirmPassword?: string }
} = useAuth();
```

### Protecting a client-only page

If your page has **no server guard** (`requireSession`), add a `useEffect` redirect to prevent flashing protected content:

```tsx
"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth";

export default function ProtectedPage() {
  const router = useRouter();
  const { isAuthenticated, isSessionPending } = useAuth();

  useEffect(() => {
    if (!isSessionPending && !isAuthenticated) router.push("/login");
  }, [isSessionPending, isAuthenticated, router]);

  if (isSessionPending) return null; // still resolving
  if (!isAuthenticated) return null; // redirect in-flight, prevent flash

  return <p>Protected content</p>;
}
```

---

## Components

### `<LoginForm />`

Drop-in login form. Handles client + server Zod validation, field-level errors, loading state, and redirect to `/dashboard` on success.

| Prop        | Type     | Required | Description              |
| ----------- | -------- | -------- | ------------------------ |
| `className` | `string` | ❌       | Custom CSS classes       |
| `...props`  | `div`    | ❌       | Passed to the root `div` |

```tsx
<LoginForm className="w-full max-w-sm" />
```

Includes a "Forgot your password?" link to `/forgot-password` and a "Sign up" link to `/signup`. Update these paths to match your routing.

### `<SignupForm />`

Drop-in signup form. Collects name, email, password, and confirm password. Password rules: min 8 chars, requires uppercase, lowercase, number, and symbol.

| Prop        | Type     | Required | Description              |
| ----------- | -------- | -------- | ------------------------ |
| `className` | `string` | ❌       | Custom CSS classes       |
| `...props`  | `div`    | ❌       | Passed to the root `div` |

```tsx
<SignupForm className="w-full max-w-sm" />
```

### `<LogoutButton />`

Drop-in logout trigger. Works in both server and client components. Shows a spinner during sign-out.

| Prop        | Type            | Required | Default     | Description        |
| ----------- | --------------- | -------- | ----------- | ------------------ |
| `variant`   | `ButtonVariant` | ❌       | `"outline"` | shadcn/ui variant  |
| `className` | `string`        | ❌       | —           | Custom CSS classes |

```tsx
<LogoutButton />
<LogoutButton variant="ghost" className="mt-4" />
```

---

## Validation

Schemas live in `auth.schemas.ts` and run on **both client and server** — client for instant feedback, server as a bypass-proof second layer.

| Rule              | Sign In | Sign Up |
| ----------------- | ------- | ------- |
| Email required    | ✅      | ✅      |
| Email format      | ✅      | ✅      |
| Password required | ✅      | ✅      |
| Password min 8    | —       | ✅      |
| Uppercase letter  | —       | ✅      |
| Lowercase letter  | —       | ✅      |
| Number            | —       | ✅      |
| Symbol            | —       | ✅      |
| Passwords match   | —       | ✅      |

---

## Social Providers (Optional)

Google and GitHub providers are pre-wired but commented out in `lib/auth.ts`. To enable:

1. Add env vars:

```bash
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...

GITHUB_CLIENT_ID=...
GITHUB_CLIENT_SECRET=...
```

1. Uncomment the `socialProviders` block in `lib/auth.ts`.
2. Uncomment the Google button in `components/login-form.tsx`.

---

## Quick Reference

| What you need                       | Use                    | Where         |
| ----------------------------------- | ---------------------- | ------------- |
| Block a page if not logged in       | `requireSession()`     | Server        |
| Show different UI for guest vs user | `getOptionalSession()` | Server        |
| Protect a mutation / server action  | `requireSession()`     | Server Action |
| Read session in a component         | `useAuth()`            | Client        |
| Sign in / sign up / sign out        | `useAuth()`            | Client        |
| Drop-in login UI                    | `<LoginForm />`        | Anywhere      |
| Drop-in signup UI                   | `<SignupForm />`       | Anywhere      |
| Drop-in logout trigger              | `<LogoutButton />`     | Anywhere      |

---

## Features

- ✅ Email + password authentication via Better Auth
- ✅ Two-layer Zod validation (client + server)
- ✅ Per-field and general error display
- ✅ Optimistic loading states on all actions
- ✅ Cookie-based sessions via `nextCookies()` plugin
- ✅ `requireSession()` — hard guard for protected pages and actions
- ✅ `getOptionalSession()` — soft guard for mixed guest/user pages
- ✅ Reactive client session via `useAuth()` — no server round-trip
- ✅ Social provider slots (Google, GitHub) — uncomment to enable
- ✅ PostgreSQL persistence via Prisma
- ✅ Redirect after sign in / sign up / sign out
