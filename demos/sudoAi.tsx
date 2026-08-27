"use client";
// ─── Hardcoded demo (mirrors AskAI.tsx's UI exactly, zero real backend) ───────
// No Groq, no DB, no auth — local state + a fake setInterval stream standing
// in for the real SDK's token-by-token output. Mirrors the real hook's
// updateLastMessage-replace pattern locally for behavior parity.

import { useRef, useEffect, useState } from "react";
import { MessageCircle, X, Bot, SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import { Shimmer } from "@/components/ai-elements/shimmer";

type ChatRole = "user" | "assistant";

interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
}

const FAKE_LOADING_MS = 500;
const THINKING_DELAY_MS = 500;
const STREAM_WORD_DELAY_MS = 40;

const CANNED_RESPONSE =
  "Thanks for trying the demo! In a real app I'd be connected to Groq via the Vercel AI SDK, streaming real responses token by token, with full conversation history persisted to your database per user. This reply is simulated — but the layout, streaming animation, and every interaction here is exactly what you get after install.";

// ─── Widget ───────────────────────────────────────────────────────────────────

function SudoAskAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [isStreaming, setIsStreaming] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const streamingRef = useRef(false);

  // Fake mount-fetch, matches the real isFetching UX beat
  useEffect(() => {
    const t = setTimeout(() => setIsFetching(false), FAKE_LOADING_MS);
    return () => clearTimeout(t);
  }, []);

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => textareaRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const updateLastMessage = (content: string) => {
    setMessages((prev) => {
      if (prev.length === 0) return prev;
      const updated = [...prev];
      updated[updated.length - 1] = { ...updated[updated.length - 1], content };
      return updated;
    });
  };

  const sendMessage = (content: string) => {
    const trimmed = content.trim();
    if (!trimmed || streamingRef.current) return;
    streamingRef.current = true;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
    };
    const assistantMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: "",
    };
    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setIsStreaming(true);

    setTimeout(() => {
      const words = CANNED_RESPONSE.split(" ");
      let i = 0;
      let accumulated = "";

      const interval = setInterval(() => {
        accumulated += (i === 0 ? "" : " ") + words[i];
        updateLastMessage(accumulated);
        i++;

        if (i >= words.length) {
          clearInterval(interval);
          setIsStreaming(false);
          streamingRef.current = false;
        }
      }, STREAM_WORD_DELAY_MS);
    }, THINKING_DELAY_MS);
  };

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isStreaming || isFetching) return;
    setInput("");
    sendMessage(trimmed);
    requestAnimationFrame(() => textareaRef.current?.focus());
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <div
        className={`w-[calc(100vw-3rem)] sm:w-[380px] h-[min(70dvh,560px)] sm:h-[560px] rounded-2xl border bg-background shadow-2xl flex flex-col overflow-hidden transition-opacity duration-150 ${
          isOpen
            ? "opacity-100"
            : "opacity-0 pointer-events-none absolute invisible"
        }`}
        aria-hidden={!isOpen}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b bg-muted/30">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary">
              <Bot className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <p className="text-sm font-semibold leading-none">Ask AI</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {isStreaming ? "Typing..." : "Online"}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-full"
            onClick={() => setIsOpen(false)}
            aria-label="Close chat"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Messages */}
        {isFetching ? (
          <div className="flex-1 min-h-0 px-4 py-4 space-y-4">
            <Skeleton className="h-10 w-3/4 rounded-xl" />
            <Skeleton className="h-10 w-1/2 rounded-xl ml-auto" />
            <Skeleton className="h-14 w-4/5 rounded-xl" />
          </div>
        ) : messages.length === 0 ? (
          <ConversationEmptyState
            className="flex-1 min-h-0"
            icon={<Bot className="h-6 w-6" />}
            title="How can I help you?"
            description="Ask me anything — this is a live, simulated demo."
          />
        ) : (
          <Conversation className="min-h-0" initial="instant">
            <ConversationContent>
              {messages.map((message, index) => {
                const isLastMessage = index === messages.length - 1;
                const isStreamingThis =
                  isStreaming && isLastMessage && message.role === "assistant";

                if (isStreamingThis && message.content.length === 0) {
                  return (
                    <Message key={message.id} from={message.role}>
                      <MessageContent>
                        <Shimmer>Thinking…</Shimmer>
                      </MessageContent>
                    </Message>
                  );
                }

                return (
                  <Message key={message.id} from={message.role}>
                    <MessageContent>
                      <MessageResponse>{message.content}</MessageResponse>
                    </MessageContent>
                  </Message>
                );
              })}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>
        )}

        {/* Input */}
        <div className="border-t bg-muted/20 p-3">
          <form onSubmit={handleSubmit}>
            <div className="flex items-end gap-2">
              <Textarea
                ref={textareaRef}
                name="message"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask a question…"
                disabled={isFetching}
                rows={1}
                className="min-h-0 resize-none rounded-xl text-sm leading-relaxed"
              />
              <Button
                type="submit"
                size="icon"
                disabled={!input.trim() || isStreaming || isFetching}
                className="shrink-0 rounded-xl h-9 w-9"
              >
                <SendHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </div>
      </div>

      {/* Floating Trigger Button */}
      <Button
        size={isOpen ? "icon" : "lg"}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close chat" : undefined}
        className={`rounded-full shadow-xl transition-all duration-200 text-white ${
          isOpen ? "h-12 w-12" : "gap-2 px-5 h-12"
        }`}
      >
        {isOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <>
            <MessageCircle className="h-5 w-5" />
            Ask AI
          </>
        )}
      </Button>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function SudoAi() {
  return (
    <main className="min-h-full bg-background px-4 py-20">
      <div className="mx-auto max-w-2xl space-y-3 text-center">
        <span className="text-sm font-medium tracking-widest text-muted-foreground">
          feature101 — ai primitive
        </span>
        <h1 className="text-3xl font-bold tracking-tight">Ask AI</h1>
        <p className="text-muted-foreground">
          This preview page is simulated — the response below is faked so you
          can see the widget without wiring up a backend. Once installed, it
          streams real responses from Groq with full conversation persistence.
        </p>
      </div>
      <SudoAskAI />
    </main>
  );
}
