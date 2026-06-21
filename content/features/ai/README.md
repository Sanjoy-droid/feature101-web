# ai

Self-hosted floating AI chat widget. Streaming responses, persisted history, zero paid runtime dependency.

## Install

```bash
npx feature101@latest add ai
```

## What you get

```
features/ai/
├── index.ts
├── ai.types.ts
├── ai.constants.ts
├── ai.actions.ts          getOrCreateConversation, getHistory
├── ai.store.ts             isOpen, messages[], conversationId
├── ai.hooks.tsx             useAi() — full async orchestration
└── components/
    └── AskAI.tsx            floating widget

app/api/ai/route.ts          streaming endpoint (Groq via Vercel AI SDK)
app/ai/page.tsx               demo page — delete once you're done
prisma/schema.prisma          AiConversation + AiMessage models (merged in)
```

## Setup

1. `DATABASE_URL` — already set if you've installed any other primitive.
2. `GROQ_API_KEY` — free at [console.groq.com](https://console.groq.com/keys).
3. `AI_SYSTEM_PROMPT` — optional, customize the assistant's behavior.
4. Replace the stub in `lib/get-current-user.ts` with your real auth.
5. `npx prisma migrate dev --name add_ai_models`

## Usage

```tsx
import { AskAI } from "@/features/ai";

// Anywhere — server or client component
<AskAI />;
```

No props required. Drop it once in `app/layout.tsx` for a global widget, or into a single page if that's all you need.

### Custom UI

```tsx
import { useAi } from "@/features/ai";

const {
  messages,
  isOpen,
  isFetching,
  isStreaming,
  error,
  sendMessage,
  openChat,
  closeChat,
  toggleChat,
  clearError,
} = useAi();
```

Build your own chat interface instead of the floating widget. `getOrCreateConversation`/`getHistory` are internal Server Actions — `useAi()` already orchestrates them, don't call directly.

## How it works

- One conversation per user, enforced at the DB level (`userId @unique`).
- `app/api/ai/route.ts` is the one deviation from the Server Action pattern — streaming requires a Route Handler.
- Last 20 messages (`HISTORY_LIMIT` in `ai.constants.ts`) are sent to the LLM as context on every request.
- Generation failures are caught mid-stream and surfaced as a visible fallback message — never a silent empty response.

## Known limitations (v1)

- Single conversation per user — no multi-thread/chat-history sidebar.
- No pagination for messages beyond `HISTORY_LIMIT` — older messages aren't loadable by scrolling up.
- System-prompt-only — no retrieval/RAG. Deferred to a future `ai-rag` primitive.

## Swap providers

Default is Groq (`llama-3.3-70b-versatile`). To switch, edit the `model` line in `app/api/ai/route.ts` — one line, any Vercel AI SDK provider works (`@ai-sdk/openai`, `@ai-sdk/google`, etc.).
