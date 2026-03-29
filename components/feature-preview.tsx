"use client";

/**
 * feature-preview.tsx — feature101 hero interactive demo (PRO v3)
 * Place at: src/components/feature-preview.tsx
 *
 * Exports:
 *   FeaturePreview  — 2-tab widget: "Live Preview" | "Generated Files"
 *   CopyCommand     — click-to-copy CLI chip for CTA section
 *
 * Live Preview tab:
 *   - Interactive post card with LikeButton + FollowButton
 *   - Heart scales + pulses on click
 *   - Follow button simulates 350 ms loading state
 *   - Follower count ticks up/down
 *
 * Generated Files tab:
 *   - Files type in one-by-one (120 ms per file, simulating CLI output)
 *   - Color-coded by type: server / client / zustand / shadcn / prisma
 *   - "Done in ~30s" summary line after all files appear
 *   - Blinking cursor while in-progress
 */

import { useState, useEffect, useRef } from "react";
import {
  Heart,
  MessageCircle,
  Share2,
  Copy,
  Check,
  CheckCircle,
  Loader2,
  Play,
  FolderOpen,
} from "lucide-react";

/* ─── Types ─── */
type Tab = "preview" | "files";

interface FileNode {
  name: string;
  tag?: string;
  tagClass?: string;
  indent: number;
  isDir?: boolean;
  color?: string;
}

/* ─── Data ─── */
const fileTree: FileNode[] = [
  {
    name: "features/like/",
    indent: 0,
    isDir: true,
    color: "oklch(0.72 0.06 280)",
  },
  { name: "index.ts", indent: 1, color: "oklch(0.65 0.15 265)" },
  {
    name: "like.actions.ts",
    indent: 1,
    tag: "use server",
    tagClass: "tag-server",
    color: "oklch(0.72 0.18 150)",
  },
  {
    name: "like.hooks.ts",
    indent: 1,
    tag: "use client",
    tagClass: "tag-client",
    color: "oklch(0.65 0.2 240)",
  },
  {
    name: "like.store.ts",
    indent: 1,
    tag: "zustand",
    tagClass: "tag-zustand",
    color: "oklch(0.72 0.18 80)",
  },
  { name: "like.types.ts", indent: 1, color: "oklch(0.68 0.05 280)" },
  {
    name: "components/",
    indent: 1,
    isDir: true,
    color: "oklch(0.72 0.06 280)",
  },
  {
    name: "LikeButton.tsx",
    indent: 2,
    tag: "shadcn/ui",
    tagClass: "tag-shadcn",
    color: "oklch(0.72 0.18 340)",
  },
  { name: "lib/prisma.ts", indent: 0, color: "oklch(0.65 0.15 265)" },
  {
    name: "prisma/schema.prisma",
    indent: 0,
    tag: "merged",
    tagClass: "tag-prisma",
    color: "oklch(0.68 0.18 310)",
  },
  { name: "prisma.config.ts", indent: 0, color: "oklch(0.65 0.15 265)" },
];

/* ═══════════════════════════════════════════
   FeaturePreview
═══════════════════════════════════════════ */
export function FeaturePreview() {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(24);
  const [following, setFollowing] = useState(false);
  const [followLoading, setFollowLoading] = useState(false);
  const [followerCount, setFollowerCount] = useState(312);
  const [activeTab, setActiveTab] = useState<Tab>("preview");
  const [heartAnim, setHeartAnim] = useState(false);
  const [visibleFiles, setVisibleFiles] = useState(0);
  const fileTimerRef = useRef<NodeJS.Timeout | null>(null);

  /* ── Like handler ── */
  const handleLike = () => {
    const next = !liked;
    setLiked(next);
    setLikeCount((c) => (next ? c + 1 : c - 1));
    setHeartAnim(true);
    setTimeout(() => setHeartAnim(false), 380);
  };

  /* ── Follow handler — simulates 350 ms loading ── */
  const handleFollow = async () => {
    if (followLoading) return;
    setFollowLoading(true);
    await new Promise((r) => setTimeout(r, 350));
    const next = !following;
    setFollowing(next);
    setFollowerCount((c) => (next ? c + 1 : c - 1));
    setFollowLoading(false);
  };

  /* ── Animate file tree when "files" tab opens ── */
  useEffect(() => {
    if (activeTab !== "files") return;
    setVisibleFiles(0);
    let i = 0;
    const tick = () => {
      i++;
      setVisibleFiles(i);
      if (i < fileTree.length) {
        fileTimerRef.current = setTimeout(tick, 110);
      }
    };
    fileTimerRef.current = setTimeout(tick, 250);
    return () => {
      if (fileTimerRef.current) clearTimeout(fileTimerRef.current);
    };
  }, [activeTab]);

  const done = visibleFiles >= fileTree.length;

  return (
    <div className="relative w-full max-w-[400px]">
      {/* ── Ambient glow ── */}
      <div
        className="pointer-events-none absolute -inset-12 rounded-3xl"
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% 50%, oklch(0.6 0.15 265 / 18%), transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* ── CLI command badges ── */}
      <div className="relative mb-3 flex flex-wrap items-center gap-1.5 px-1">
        {["add like", "add follow"].map((cmd) => (
          <span
            key={cmd}
            className="rounded-full font-mono text-[10px] tracking-tight px-2.5 py-0.5"
            style={{
              background: "oklch(0.6 0.15 265 / 10%)",
              color: "oklch(0.65 0.15 265)",
              border: "1px solid oklch(0.6 0.15 265 / 22%)",
            }}
          >
            $ npx feature101@latest {cmd}
          </span>
        ))}
      </div>

      {/* ── Main card ── */}
      <div
        className="relative overflow-hidden rounded-2xl shadow-2xl"
        style={{
          background: "var(--card)",
          border: "1px solid oklch(0.6 0.15 265 / 28%)",
          boxShadow:
            "0 0 0 1px oklch(0.6 0.15 265 / 8%), 0 28px 56px -14px oklch(0 0 0 / 42%)",
        }}
      >
        {/* ── Tab bar ── */}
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

          {/* Installed badge */}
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

        {/* ── Tab content ── */}
        <div className="p-4">
          {activeTab === "preview" ? (
            /* ══ PREVIEW TAB ══ */
            <div
              className="rounded-xl border p-4"
              style={{
                background: "var(--background)",
                borderColor: "var(--border)",
              }}
            >
              {/* Author row */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.6 0.15 265), oklch(0.58 0.22 300))",
                      color: "white",
                      boxShadow: "0 0 0 2px oklch(0.6 0.15 265 / 20%)",
                    }}
                  >
                    AC
                  </div>
                  <div>
                    <p
                      className="text-xs font-semibold leading-tight"
                      style={{ color: "var(--foreground)" }}
                    >
                      Alex Chen
                    </p>
                    <p
                      className="text-[10px] leading-tight"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      @alexchen · 2m ago
                    </p>
                  </div>
                </div>

                {/* ← FollowButton (with loading state) */}
                <button
                  onClick={handleFollow}
                  disabled={followLoading}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 active:scale-95 disabled:cursor-not-allowed"
                  style={
                    following
                      ? {
                          border: "1px solid var(--border)",
                          color: "var(--muted-foreground)",
                          background: "transparent",
                        }
                      : {
                          background: "oklch(0.6 0.15 265)",
                          color: "oklch(0.14 0.02 280)",
                          border: "1px solid transparent",
                          boxShadow: "0 0 10px -2px oklch(0.6 0.15 265 / 40%)",
                        }
                  }
                >
                  {followLoading && (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  )}
                  {following ? "Following" : "Follow"}
                </button>
              </div>

              {/* Post body */}
              <p
                className="mt-3 text-xs leading-relaxed"
                style={{ color: "var(--muted-foreground)" }}
              >
                Shipped my SaaS MVP in 3 days using{" "}
                <span
                  className="font-semibold"
                  style={{ color: "oklch(0.6 0.15 265)" }}
                >
                  feature101
                </span>
                . Like + Follow added in 60 seconds flat. This is insane. 🚀
              </p>

              {/* Action row */}
              <div
                className="mt-3 flex items-center gap-4 border-t pt-3"
                style={{ borderColor: "var(--border)" }}
              >
                {/* ← LikeButton (with scale pulse) */}
                <button
                  onClick={handleLike}
                  className="flex items-center gap-1.5 transition-all duration-150 active:scale-90"
                  aria-label={liked ? "Unlike" : "Like"}
                >
                  <Heart
                    className="h-4 w-4 transition-all duration-200"
                    style={{
                      transform: heartAnim ? "scale(1.35)" : "scale(1)",
                      fill: liked ? "rgb(239 68 68)" : "transparent",
                      color: liked
                        ? "rgb(239 68 68)"
                        : "var(--muted-foreground)",
                      filter: heartAnim
                        ? "drop-shadow(0 0 6px rgb(239 68 68 / 60%))"
                        : "none",
                    }}
                  />
                  <span
                    className="font-mono text-xs tabular-nums transition-colors duration-200"
                    style={{
                      color: liked
                        ? "rgb(239 68 68)"
                        : "var(--muted-foreground)",
                    }}
                  >
                    {likeCount}
                  </span>
                </button>

                <button className="flex items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity">
                  <MessageCircle
                    className="h-4 w-4"
                    style={{ color: "var(--muted-foreground)" }}
                  />
                  <span
                    className="text-xs"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    8
                  </span>
                </button>

                <button className="ml-auto opacity-60 hover:opacity-100 transition-opacity">
                  <Share2
                    className="h-4 w-4"
                    style={{ color: "var(--muted-foreground)" }}
                  />
                </button>
              </div>
            </div>
          ) : (
            /* ══ FILES TAB ══ */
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

              {/* Blinking cursor while animating */}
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

              {/* Done summary */}
              {done && (
                <div
                  className="mt-3 border-t pt-2"
                  style={{ borderColor: "oklch(0.25 0.03 280 / 40%)" }}
                >
                  <span style={{ color: "oklch(0.65 0.18 150)" }}>
                    ✓ Done in ~30s
                  </span>
                  <span style={{ color: "oklch(0.45 0.05 280)" }}>
                    {" · "}11 files · ~250 lines · you own it
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── Footer stats row ── */}
        <div
          className="flex items-center justify-between px-4 pb-3.5 text-[10px]"
          style={{ color: "var(--muted-foreground)" }}
        >
          <span>
            <span
              className="font-semibold tabular-nums transition-all duration-300"
              style={{ color: "var(--foreground)" }}
            >
              {followerCount}
            </span>{" "}
            {followerCount === 1 ? "follower" : "followers"}
          </span>
          <span
            className="font-mono"
            style={{ color: "oklch(0.6 0.15 265 / 55%)" }}
          >
            {activeTab === "preview"
              ? "FollowButton + LikeButton"
              : "feature101 CLI output"}
            {" →"}
          </span>
        </div>

        {/* ── Import snippet ── */}
        <div
          className="border-t px-4 py-3 font-mono text-[10px] leading-relaxed"
          style={{
            background: "oklch(0.125 0.02 280)",
            borderColor: "oklch(0.6 0.15 265 / 14%)",
            color: "oklch(0.55 0.05 280)",
          }}
        >
          <span style={{ color: "oklch(0.62 0.15 200)" }}>import</span>
          <span style={{ color: "oklch(0.68 0.05 280)" }}>
            {" { LikeButton } "}
          </span>
          <span style={{ color: "oklch(0.62 0.15 200)" }}>from</span>
          <span style={{ color: "oklch(0.75 0.18 150)" }}>
            {' "@/features/like"'}
          </span>
          <br />
          <span style={{ color: "oklch(0.62 0.15 200)" }}>import</span>
          <span style={{ color: "oklch(0.68 0.05 280)" }}>
            {" { FollowButton } "}
          </span>
          <span style={{ color: "oklch(0.62 0.15 200)" }}>from</span>
          <span style={{ color: "oklch(0.75 0.18 150)" }}>
            {' "@/features/follow"'}
          </span>
        </div>
      </div>

      {/* ── Hint text ── */}
      <p
        className="mt-2.5 text-center text-[10px]"
        style={{ color: "oklch(0.6 0.15 265 / 45%)" }}
      >
        ↑ interactive — click buttons or switch tabs
      </p>
    </div>
  );
}

/* ═══════════════════════════════════════════
   CopyCommand
   Click-to-copy CLI chip used in CTA section.
═══════════════════════════════════════════ */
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
