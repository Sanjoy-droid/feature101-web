"use client";

/**
 * feature-preview.tsx — hero interactive demo, anchored on `ai`
 *
 * Live Preview tab: floating AskAI widget — user prompt + streamed assistant reply
 * Generated Files tab: ai's real 13-file tree, typed in one-by-one
 */

import { useState, useEffect, useRef } from "react";
import {
  Copy,
  Check,
  CheckCircle,
  Play,
  FolderOpen,
  Sparkles,
  Send,
} from "lucide-react";

type Tab = "preview" | "files";

interface FileNode {
  name: string;
  tag?: string;
  tagClass?: string;
  indent: number;
  isDir?: boolean;
  color?: string;
}

const fileTree: FileNode[] = [
  {
    name: "features/ai/",
    indent: 0,
    isDir: true,
    color: "oklch(0.72 0.06 280)",
  },
  { name: "index.ts", indent: 1, color: "oklch(0.65 0.15 265)" },
  {
    name: "ai.actions.ts",
    indent: 1,
    tag: "use server",
    tagClass: "tag-server",
    color: "oklch(0.72 0.18 150)",
  },
  {
    name: "ai.hooks.tsx",
    indent: 1,
    tag: "use client",
    tagClass: "tag-client",
    color: "oklch(0.65 0.2 240)",
  },
  {
    name: "ai.store.ts",
    indent: 1,
    tag: "zustand",
    tagClass: "tag-zustand",
    color: "oklch(0.72 0.18 80)",
  },
  { name: "ai.types.ts", indent: 1, color: "oklch(0.68 0.05 280)" },
  { name: "ai.constants.ts", indent: 1, color: "oklch(0.68 0.05 280)" },
  {
    name: "components/",
    indent: 1,
    isDir: true,
    color: "oklch(0.72 0.06 280)",
  },
  {
    name: "AskAI.tsx",
    indent: 2,
    tag: "shadcn/ui",
    tagClass: "tag-shadcn",
    color: "oklch(0.72 0.18 340)",
  },
  { name: "app/ai/page.tsx", indent: 0, color: "oklch(0.65 0.15 265)" },
  {
    name: "app/api/ai/route.ts",
    indent: 0,
    tag: "streaming",
    tagClass: "tag-server",
    color: "oklch(0.72 0.18 150)",
  },
  { name: "lib/prisma.ts", indent: 0, color: "oklch(0.65 0.15 265)" },
  { name: "lib/get-current-user.ts", indent: 0, color: "oklch(0.7 0.14 30)" },
  {
    name: "prisma/schema.prisma",
    indent: 0,
    tag: "merged",
    tagClass: "tag-prisma",
    color: "oklch(0.68 0.18 310)",
  },
  { name: "prisma.config.ts", indent: 0, color: "oklch(0.65 0.15 265)" },
];

const USER_PROMPT = "How do I add auth to my app?";
const AI_REPLY =
  "Run npx feature101@latest add auth — installs Better Auth, Prisma, and session handling in about 30 seconds.";

export function FeaturePreview() {
  const [activeTab, setActiveTab] = useState<Tab>("preview");
  const [visibleFiles, setVisibleFiles] = useState(0);
  const fileTimerRef = useRef<NodeJS.Timeout | null>(null);

  const [asked, setAsked] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [streamedChars, setStreamedChars] = useState(0);
  const streamTimerRef = useRef<NodeJS.Timeout | null>(null);

  const runDemo = () => {
    if (thinking) return;
    setAsked(true);
    setThinking(true);
    setStreamedChars(0);
    setTimeout(() => {
      setThinking(false);
      let i = 0;
      const tick = () => {
        i += 2;
        setStreamedChars(i);
        if (i < AI_REPLY.length) {
          streamTimerRef.current = setTimeout(tick, 18);
        }
      };
      tick();
    }, 550);
  };

  // Auto-run once when the preview tab first mounts into view
  useEffect(() => {
    const t = setTimeout(() => runDemo(), 500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (activeTab !== "files") return;
    setVisibleFiles(0);
    let i = 0;
    const tick = () => {
      i++;
      setVisibleFiles(i);
      if (i < fileTree.length) {
        fileTimerRef.current = setTimeout(tick, 90);
      }
    };
    fileTimerRef.current = setTimeout(tick, 250);
    return () => {
      if (fileTimerRef.current) clearTimeout(fileTimerRef.current);
    };
  }, [activeTab]);

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) clearTimeout(streamTimerRef.current);
    };
  }, []);

  const done = visibleFiles >= fileTree.length;
  const streaming = thinking || (asked && streamedChars < AI_REPLY.length);

  return (
    <div className="relative w-full max-w-[400px]">
      <div
        className="pointer-events-none absolute -inset-12 rounded-3xl"
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% 50%, oklch(0.6 0.15 265 / 18%), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mb-3 flex flex-wrap items-center gap-1.5 px-1">
        <span
          className="rounded-full font-mono text-[10px] tracking-tight px-2.5 py-0.5"
          style={{
            background: "oklch(0.6 0.15 265 / 10%)",
            color: "oklch(0.65 0.15 265)",
            border: "1px solid oklch(0.6 0.15 265 / 22%)",
          }}
        >
          $ npx feature101@latest add ai
        </span>
      </div>

      <div
        className="relative overflow-hidden rounded-2xl shadow-2xl"
        style={{
          background: "var(--card)",
          border: "1px solid oklch(0.6 0.15 265 / 28%)",
          boxShadow:
            "0 0 0 1px oklch(0.6 0.15 265 / 8%), 0 28px 56px -14px oklch(0 0 0 / 42%)",
        }}
      >
        <div
          className="flex items-center border-b"
          style={{
            borderColor: "oklch(0.6 0.15 265 / 14%)",
            background: "oklch(0.6 0.15 265 / 4%)",
          }}
        >
          {(
            [
              { id: "preview" as Tab, label: "Live Preview", Icon: Play },
              {
                id: "files" as Tab,
                label: "Generated Files",
                Icon: FolderOpen,
              },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className="fp-tab relative flex items-center gap-1.5 px-3.5 py-2.5 text-[11px] font-medium transition-colors duration-150"
              style={{
                color:
                  activeTab === id
                    ? "oklch(0.65 0.15 265)"
                    : "var(--muted-foreground)",
              }}
            >
              <Icon className="h-3 w-3 opacity-70" />
              {label}
              {activeTab === id && (
                <span
                  className="absolute bottom-0 left-0 right-0 h-px"
                  style={{ background: "oklch(0.6 0.15 265)" }}
                />
              )}
            </button>
          ))}

          <span
            className="ml-auto mr-3 flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold"
            style={{
              background: "oklch(0.65 0.18 150 / 12%)",
              color: "oklch(0.65 0.18 150)",
              border: "1px solid oklch(0.65 0.18 150 / 22%)",
            }}
          >
            <CheckCircle className="h-2.5 w-2.5" />
            installed
          </span>
        </div>

        <div className="p-4">
          {activeTab === "preview" ? (
            <div
              className="flex flex-col rounded-xl border"
              style={{
                background: "var(--background)",
                borderColor: "var(--border)",
              }}
            >
              <div
                className="flex items-center gap-2 border-b px-3.5 py-2.5"
                style={{ borderColor: "var(--border)" }}
              >
                <div
                  className="flex h-6 w-6 items-center justify-center rounded-full"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.6 0.15 265), oklch(0.58 0.22 300))",
                  }}
                >
                  <Sparkles className="h-3 w-3 text-white" />
                </div>
                <span
                  className="text-xs font-semibold"
                  style={{ color: "var(--foreground)" }}
                >
                  Ask AI
                </span>
                <span
                  className="ml-auto text-[9px] font-mono"
                  style={{ color: "oklch(0.6 0.15 265 / 55%)" }}
                >
                  llama-3.3-70b
                </span>
              </div>

              <div className="flex flex-col gap-2.5 px-3.5 py-3.5 min-h-[132px]">
                <div className="flex justify-end">
                  <div
                    className="max-w-[80%] rounded-2xl rounded-br-sm px-3 py-1.5 text-[11px] leading-relaxed"
                    style={{
                      background: "oklch(0.6 0.15 265)",
                      color: "oklch(0.14 0.02 280)",
                    }}
                  >
                    {USER_PROMPT}
                  </div>
                </div>

                {asked && (
                  <div className="flex justify-start">
                    <div
                      className="max-w-[85%] rounded-2xl rounded-bl-sm px-3 py-1.5 text-[11px] leading-relaxed"
                      style={{
                        background: "var(--muted)",
                        color: "var(--foreground)",
                      }}
                    >
                      {thinking ? (
                        <span className="fp-shimmer inline-flex gap-1">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ background: "oklch(0.6 0.15 265 / 60%)" }}
                          />
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ background: "oklch(0.6 0.15 265 / 60%)" }}
                          />
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ background: "oklch(0.6 0.15 265 / 60%)" }}
                          />
                        </span>
                      ) : (
                        <>
                          {AI_REPLY.slice(0, streamedChars)}
                          {streaming && (
                            <span
                              className="fp-cursor"
                              style={{ color: "oklch(0.6 0.15 265)" }}
                            >
                              ▋
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div
                className="flex items-center gap-2 border-t px-3 py-2.5"
                style={{ borderColor: "var(--border)" }}
              >
                <div
                  className="flex-1 rounded-full px-3 py-1.5 text-[11px]"
                  style={{
                    background: "var(--muted)",
                    color: "var(--muted-foreground)",
                  }}
                >
                  Ask anything…
                </div>
                <button
                  onClick={runDemo}
                  disabled={streaming}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-150 active:scale-90 disabled:opacity-50"
                  style={{
                    background: "oklch(0.6 0.15 265)",
                    boxShadow: "0 0 10px -2px oklch(0.6 0.15 265 / 40%)",
                  }}
                  aria-label="Ask again"
                >
                  <Send
                    className="h-3.5 w-3.5"
                    style={{ color: "oklch(0.14 0.02 280)" }}
                  />
                </button>
              </div>
            </div>
          ) : (
            <div
              className="rounded-xl border px-4 py-3 font-mono text-[10px] leading-loose"
              style={{
                background: "oklch(0.125 0.02 280)",
                borderColor: "oklch(0.25 0.03 280 / 50%)",
                minHeight: "180px",
              }}
            >
              {fileTree.slice(0, visibleFiles).map((file, i) => (
                <div
                  key={i}
                  className="fp-file-row flex items-center gap-2"
                  style={{ paddingLeft: `${file.indent * 14}px` }}
                >
                  <span style={{ color: "oklch(0.55 0.18 150)" }}>✓</span>
                  <span style={{ color: file.color ?? "oklch(0.68 0.05 280)" }}>
                    {file.name}
                  </span>
                  {file.tag && (
                    <span className={`fp-tag ${file.tagClass ?? ""}`}>
                      {file.tag}
                    </span>
                  )}
                </div>
              ))}

              {!done && (
                <div className="flex items-center gap-2 mt-0.5">
                  <span
                    className="fp-cursor"
                    style={{ color: "oklch(0.6 0.15 265)" }}
                  >
                    ▋
                  </span>
                </div>
              )}

              {done && (
                <div
                  className="mt-3 border-t pt-2"
                  style={{ borderColor: "oklch(0.25 0.03 280 / 40%)" }}
                >
                  <span style={{ color: "oklch(0.65 0.18 150)" }}>
                    ✓ Done in ~30s
                  </span>
                  <span style={{ color: "oklch(0.45 0.05 280)" }}>
                    {" · "}
                    13 files · streaming · you own it
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        <div
          className="flex items-center justify-between px-4 pb-3.5 text-[10px]"
          style={{ color: "var(--muted-foreground)" }}
        >
          <span>Groq · streaming · zero paid runtime dep</span>
          <span
            className="font-mono"
            style={{ color: "oklch(0.6 0.15 265 / 55%)" }}
          >
            {activeTab === "preview" ? "AskAI widget" : "feature101 CLI output"}
            {" →"}
          </span>
        </div>

        <div
          className="border-t px-4 py-3 font-mono text-[10px] leading-relaxed"
          style={{
            background: "oklch(0.125 0.02 280)",
            borderColor: "oklch(0.6 0.15 265 / 14%)",
            color: "oklch(0.55 0.05 280)",
          }}
        >
          <span style={{ color: "oklch(0.62 0.15 200)" }}>import</span>
          <span style={{ color: "oklch(0.68 0.05 280)" }}>{" { AskAI } "}</span>
          <span style={{ color: "oklch(0.62 0.15 200)" }}>from</span>
          <span style={{ color: "oklch(0.75 0.18 150)" }}>
            {' "@/features/ai"'}
          </span>
          <br />
          <span style={{ color: "oklch(0.45 0.05 280)" }}>
            {"// drop it in app/layout.tsx"}
          </span>
        </div>
      </div>

      <p
        className="mt-2.5 text-center text-[10px]"
        style={{ color: "oklch(0.6 0.15 265 / 45%)" }}
      >
        ↑ interactive — tap send or switch tabs
      </p>
    </div>
  );
}

export function CopyCommand({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // silent fail
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="copy-command-chip group flex items-center gap-3 rounded-xl border bg-card px-5 py-3 font-mono text-sm transition-all duration-150 hover:-translate-y-px active:translate-y-0"
      style={{
        borderColor: copied
          ? "oklch(0.55 0.18 150 / 45%)"
          : "oklch(0.6 0.15 265 / 22%)",
        boxShadow: copied ? "0 0 0 3px oklch(0.55 0.18 150 / 10%)" : "none",
      }}
      aria-label="Copy install command"
    >
      <span style={{ color: "oklch(0.6 0.15 265 / 55%)" }}>$</span>
      <span
        className="transition-colors"
        style={{ color: "var(--muted-foreground)" }}
      >
        {code}
      </span>
      <span className="ml-1">
        {copied ? (
          <Check className="h-4 w-4" style={{ color: "oklch(0.6 0.18 150)" }} />
        ) : (
          <Copy
            className="h-4 w-4 opacity-35 transition-opacity group-hover:opacity-65"
            style={{ color: "var(--muted-foreground)" }}
          />
        )}
      </span>
    </button>
  );
}
