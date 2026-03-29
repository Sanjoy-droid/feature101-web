"use client";

import { useState } from "react";
import {
  Component,
  Workflow,
  Layers,
  Server,
  Database,
  FolderOpen,
  Folder,
  Copy,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ─────────────────────────────────────────────────
   SYNTAX HIGHLIGHTER
   Catppuccin Mocha token colors.
   Safe dangerouslySetInnerHTML — all input is
   100% hardcoded strings, never user-supplied.
───────────────────────────────────────────────── */
function highlight(raw: string, lang: string): string {
  const s = raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  if (lang === "prisma") {
    return s
      .replace(/(\/\/.*$)/gm, '<span class="hl-comment">$1</span>')
      .replace(
        /\b(model|datasource|generator|provider|url|output)\b/g,
        '<span class="hl-keyword">$1</span>',
      )
      .replace(
        /(@[a-zA-Z.]+(\([^)]*\))?)/g,
        '<span class="hl-decorator">$1</span>',
      )
      .replace(
        /\b(String|Int|Boolean|DateTime|Float|Json)\b/g,
        '<span class="hl-type">$1</span>',
      );
  }

  return s
    .replace(/(\/\/.*$)/gm, '<span class="hl-comment">$1</span>')
    .replace(
      /(&quot;use client&quot;|&quot;use server&quot;)/g,
      '<span class="hl-directive">$1</span>',
    )
    .replace(
      /\b(export|default|import|from|const|let|var|function|async|await|return|interface|type|class|extends|implements|new|this|null|undefined|true|false|if|else|try|catch|throw|of|in)\b/g,
      '<span class="hl-keyword">$1</span>',
    )
    .replace(
      /&quot;([^&]*)&quot;/g,
      '<span class="hl-string">&quot;$1&quot;</span>',
    )
    .replace(/`([^`]*)`/g, '<span class="hl-string">`$1`</span>')
    .replace(
      /: (string|number|boolean|void|never|unknown|any|Record|Array|Promise)\b/g,
      ': <span class="hl-type">$1</span>',
    )
    .replace(
      /(&lt;\/?[A-Z][A-Za-z]*)/g,
      '<span class="hl-component">$1</span>',
    );
}

/* ─────────────────────────────────────────────────
   TYPES
───────────────────────────────────────────────── */
type FileKey = string;

interface FileEntry {
  name: string;
  path: string;
  lang: string;
  icon: React.ElementType;
  iconColor: string;
  code: string;
}

type TreeNode =
  | { kind: "folder"; name: string; depth: number }
  | { kind: "file"; name: string; key: FileKey; depth: number };

/* ─────────────────────────────────────────────────
   CODE DATA — like
───────────────────────────────────────────────── */
const LIKE_FILES: Record<FileKey, FileEntry> = {
  "LikeButton.tsx": {
    name: "LikeButton.tsx",
    path: "features/like/components/LikeButton.tsx",
    lang: "tsx",
    icon: Component,
    iconColor: "text-pink-500",
    code: `"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLike } from "../like.hooks";
import { cn } from "@/lib/utils";

interface LikeButtonProps {
  userId: string;
  targetId: string;
  targetType: "post" | "comment";
  className?: string;
}

export function LikeButton({
  userId,
  targetId,
  targetType,
  className,
}: LikeButtonProps) {
  const { isLiked, count, toggle, isPending } =
    useLike({ userId, targetId, targetType });

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggle}
      disabled={isPending}
      className={cn(
        "gap-1.5 text-muted-foreground hover:text-rose-500",
        className
      )}
    >
      <Heart
        className={cn(
          "h-4 w-4 transition-colors",
          isLiked && "fill-rose-500 text-rose-500"
        )}
      />
      <span className="text-xs tabular-nums">{count}</span>
    </Button>
  );
}`,
  },
  "like.hooks.ts": {
    name: "like.hooks.ts",
    path: "features/like/like.hooks.ts",
    lang: "ts",
    icon: Workflow,
    iconColor: "text-blue-500",
    code: `"use client";

import { useCallback } from "react";
import { useLikeStore } from "./like.store";
import { toggleLike } from "./like.actions";

interface UseLikeOptions {
  userId: string;
  targetId: string;
  targetType: "post" | "comment";
}

export function useLike({
  userId,
  targetId,
  targetType,
}: UseLikeOptions) {
  const { likes, optimisticToggle, rollback } = useLikeStore();
  const key = \`\${targetId}:\${targetType}\`;
  const state = likes[key] ?? {
    isLiked: false,
    count: 0,
    isPending: false,
  };

  const toggle = useCallback(async () => {
    optimisticToggle(key);
    try {
      await toggleLike({ userId, targetId, targetType });
    } catch {
      rollback(key);
    }
  }, [userId, targetId, targetType, key, optimisticToggle, rollback]);

  return { ...state, toggle };
}`,
  },
  "like.store.ts": {
    name: "like.store.ts",
    path: "features/like/like.store.ts",
    lang: "ts",
    icon: Layers,
    iconColor: "text-amber-500",
    code: `"use client";

import { create } from "zustand";

interface LikeEntry {
  isLiked: boolean;
  count: number;
  isPending: boolean;
}

interface LikeState {
  likes: Record<string, LikeEntry>;
  optimisticToggle: (key: string) => void;
  rollback: (key: string) => void;
}

export const useLikeStore = create<LikeState>((set) => ({
  likes: {},

  optimisticToggle: (key) =>
    set((s) => {
      const prev = s.likes[key] ?? { isLiked: false, count: 0 };
      return {
        likes: {
          ...s.likes,
          [key]: {
            isLiked: !prev.isLiked,
            count: prev.count + (prev.isLiked ? -1 : 1),
            isPending: true,
          },
        },
      };
    }),

  rollback: (key) =>
    set((s) => {
      const cur = s.likes[key];
      if (!cur) return s;
      return {
        likes: {
          ...s.likes,
          [key]: {
            isLiked: !cur.isLiked,
            count: cur.count + (cur.isLiked ? -1 : 1),
            isPending: false,
          },
        },
      };
    }),
}));`,
  },
  "like.actions.ts": {
    name: "like.actions.ts",
    path: "features/like/like.actions.ts",
    lang: "ts",
    icon: Server,
    iconColor: "text-emerald-500",
    code: `"use server";

import { prisma } from "@/lib/prisma";

interface ToggleLikeInput {
  userId: string;
  targetId: string;
  targetType: string;
}

export async function toggleLike({
  userId,
  targetId,
  targetType,
}: ToggleLikeInput) {
  const existing = await prisma.like.findFirst({
    where: { userId, targetId, targetType },
  });

  if (existing) {
    await prisma.like.delete({ where: { id: existing.id } });
    return { liked: false };
  }

  await prisma.like.create({
    data: { userId, targetId, targetType },
  });

  return { liked: true };
}

export async function getLikeStats(
  targetId: string,
  targetType: string
) {
  return prisma.like.count({
    where: { targetId, targetType },
  });
}`,
  },
  "schema.prisma": {
    name: "schema.prisma",
    path: "prisma/schema.prisma",
    lang: "prisma",
    icon: Database,
    iconColor: "text-purple-500",
    code: `// Merged into your existing prisma/schema.prisma

model Like {
  id         String   @id @default(cuid())
  userId     String
  targetId   String
  targetType String
  createdAt  DateTime @default(now())

  @@unique([userId, targetId, targetType])
  @@index([targetId, targetType])
  @@map("likes")
}`,
  },
};

/* ─────────────────────────────────────────────────
   CODE DATA — follow
───────────────────────────────────────────────── */
const FOLLOW_FILES: Record<FileKey, FileEntry> = {
  "FollowButton.tsx": {
    name: "FollowButton.tsx",
    path: "features/follow/components/FollowButton.tsx",
    lang: "tsx",
    icon: Component,
    iconColor: "text-pink-500",
    code: `"use client";

import { UserPlus, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFollow } from "../follow.hooks";
import { cn } from "@/lib/utils";

interface FollowButtonProps {
  followerId: string;
  followingId: string;
  className?: string;
}

export function FollowButton({
  followerId,
  followingId,
  className,
}: FollowButtonProps) {
  const { isFollowing, toggle, isPending } = useFollow({
    followerId,
    followingId,
  });

  return (
    <Button
      variant={isFollowing ? "outline" : "default"}
      size="sm"
      onClick={toggle}
      disabled={isPending}
      className={cn(
        "gap-1.5 transition-all",
        isFollowing &&
          "hover:border-destructive hover:text-destructive",
        className
      )}
    >
      {isFollowing ? (
        <UserCheck className="h-4 w-4" />
      ) : (
        <UserPlus className="h-4 w-4" />
      )}
      {isFollowing ? "Following" : "Follow"}
    </Button>
  );
}`,
  },
  "follow.hooks.ts": {
    name: "follow.hooks.ts",
    path: "features/follow/follow.hooks.ts",
    lang: "ts",
    icon: Workflow,
    iconColor: "text-blue-500",
    code: `"use client";

import { useCallback } from "react";
import { useFollowStore } from "./follow.store";
import { toggleFollow } from "./follow.actions";

interface UseFollowOptions {
  followerId: string;
  followingId: string;
}

export function useFollow({
  followerId,
  followingId,
}: UseFollowOptions) {
  const { follows, optimisticToggle, rollback } = useFollowStore();
  const key = \`\${followerId}:\${followingId}\`;
  const state = follows[key] ?? {
    isFollowing: false,
    isPending: false,
  };

  const toggle = useCallback(async () => {
    optimisticToggle(key);
    try {
      await toggleFollow({ followerId, followingId });
    } catch {
      rollback(key);
    }
  }, [followerId, followingId, key, optimisticToggle, rollback]);

  return { ...state, toggle };
}`,
  },
  "follow.store.ts": {
    name: "follow.store.ts",
    path: "features/follow/follow.store.ts",
    lang: "ts",
    icon: Layers,
    iconColor: "text-amber-500",
    code: `"use client";

import { create } from "zustand";

interface FollowEntry {
  isFollowing: boolean;
  isPending: boolean;
}

interface FollowState {
  follows: Record<string, FollowEntry>;
  optimisticToggle: (key: string) => void;
  rollback: (key: string) => void;
}

export const useFollowStore = create<FollowState>((set) => ({
  follows: {},

  optimisticToggle: (key) =>
    set((s) => {
      const prev = s.follows[key] ?? { isFollowing: false };
      return {
        follows: {
          ...s.follows,
          [key]: { isFollowing: !prev.isFollowing, isPending: true },
        },
      };
    }),

  rollback: (key) =>
    set((s) => {
      const cur = s.follows[key];
      if (!cur) return s;
      return {
        follows: {
          ...s.follows,
          [key]: {
            isFollowing: !cur.isFollowing,
            isPending: false,
          },
        },
      };
    }),
}));`,
  },
  "follow.actions.ts": {
    name: "follow.actions.ts",
    path: "features/follow/follow.actions.ts",
    lang: "ts",
    icon: Server,
    iconColor: "text-emerald-500",
    code: `"use server";

import { prisma } from "@/lib/prisma";

interface ToggleFollowInput {
  followerId: string;
  followingId: string;
}

export async function toggleFollow({
  followerId,
  followingId,
}: ToggleFollowInput) {
  const existing = await prisma.follow.findFirst({
    where: { followerId, followingId },
  });

  if (existing) {
    await prisma.follow.delete({ where: { id: existing.id } });
    return { following: false };
  }

  await prisma.follow.create({
    data: { followerId, followingId },
  });

  return { following: true };
}

export async function getFollowStats(userId: string) {
  const [followers, following] = await Promise.all([
    prisma.follow.count({ where: { followingId: userId } }),
    prisma.follow.count({ where: { followerId: userId } }),
  ]);
  return { followers, following };
}`,
  },
  "schema.prisma": {
    name: "schema.prisma",
    path: "prisma/schema.prisma",
    lang: "prisma",
    icon: Database,
    iconColor: "text-purple-500",
    code: `// Merged into your existing prisma/schema.prisma

model Follow {
  id          String   @id @default(cuid())
  followerId  String
  followingId String
  createdAt   DateTime @default(now())

  @@unique([followerId, followingId])
  @@index([followerId])
  @@index([followingId])
  @@map("follows")
}`,
  },
};

/* ─────────────────────────────────────────────────
   TREE STRUCTURE
───────────────────────────────────────────────── */
const TREE: Record<string, TreeNode[]> = {
  like: [
    { kind: "folder", name: "features/like/", depth: 0 },
    { kind: "file", name: "like.actions.ts", key: "like.actions.ts", depth: 1 },
    { kind: "file", name: "like.hooks.ts", key: "like.hooks.ts", depth: 1 },
    { kind: "file", name: "like.store.ts", key: "like.store.ts", depth: 1 },
    { kind: "folder", name: "components/", depth: 1 },
    { kind: "file", name: "LikeButton.tsx", key: "LikeButton.tsx", depth: 2 },
    { kind: "folder", name: "prisma/", depth: 0 },
    { kind: "file", name: "schema.prisma", key: "schema.prisma", depth: 1 },
  ],
  follow: [
    { kind: "folder", name: "features/follow/", depth: 0 },
    {
      kind: "file",
      name: "follow.actions.ts",
      key: "follow.actions.ts",
      depth: 1,
    },
    { kind: "file", name: "follow.hooks.ts", key: "follow.hooks.ts", depth: 1 },
    { kind: "file", name: "follow.store.ts", key: "follow.store.ts", depth: 1 },
    { kind: "folder", name: "components/", depth: 1 },
    {
      kind: "file",
      name: "FollowButton.tsx",
      key: "FollowButton.tsx",
      depth: 2,
    },
    { kind: "folder", name: "prisma/", depth: 0 },
    { kind: "file", name: "schema.prisma", key: "schema.prisma", depth: 1 },
  ],
};

const ALL_FILES = { like: LIKE_FILES, follow: FOLLOW_FILES };
const DEFAULT_FILE = { like: "LikeButton.tsx", follow: "FollowButton.tsx" };
type FeatureKey = keyof typeof ALL_FILES;

/* ─────────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────────── */
export function FeatureSpotlight() {
  const [activeFeature, setActiveFeature] = useState<FeatureKey>("like");
  const [activeFileKey, setActiveFileKey] = useState<FileKey>(
    DEFAULT_FILE.like,
  );
  const [copied, setCopied] = useState(false);

  const files = ALL_FILES[activeFeature];
  const tree = TREE[activeFeature];
  const currentFile =
    files[activeFileKey] ?? files[DEFAULT_FILE[activeFeature]];
  const lineCount = currentFile.code.split("\n").length;

  const switchFeature = (feat: FeatureKey) => {
    setActiveFeature(feat);
    setActiveFileKey(DEFAULT_FILE[feat]);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(currentFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const mobileFiles = tree.filter(
    (n): n is Extract<TreeNode, { kind: "file" }> => n.kind === "file",
  );

  return (
    <div className="spotlight-window mx-auto max-w-5xl overflow-hidden rounded-xl border border-border/60 bg-[oklch(0.13_0.02_280)] shadow-2xl shadow-black/40">
      {/* Title bar */}
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="hidden font-mono text-xs text-white/20 sm:block">
          feature preview
        </span>
        {/* Feature tabs */}
        <div className="ml-auto flex items-center gap-1 rounded-lg border border-white/[0.07] bg-white/[0.03] p-1">
          {(["like", "follow"] as FeatureKey[]).map((feat) => (
            <button
              key={feat}
              onClick={() => switchFeature(feat)}
              className={cn(
                "rounded-md px-3 py-1 font-mono text-xs transition-all duration-150",
                activeFeature === feat
                  ? "bg-[oklch(0.6_0.15_265/18%)] text-[oklch(0.72_0.18_265)] border border-[oklch(0.6_0.15_265/28%)] shadow-sm"
                  : "text-white/35 hover:text-white/65",
              )}
            >
              {feat}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile file tabs */}
      <div className="flex overflow-x-auto border-b border-white/[0.06] md:hidden">
        {mobileFiles.map((node) => {
          const file = files[node.key];
          const isActive = activeFileKey === node.key;
          if (!file) return null;
          return (
            <button
              key={node.key}
              onClick={() => setActiveFileKey(node.key)}
              className={cn(
                "flex flex-shrink-0 items-center gap-1.5 border-b-2 px-3 py-2.5 font-mono text-[11px] transition-colors",
                isActive
                  ? "border-[oklch(0.6_0.15_265)] bg-[oklch(0.6_0.15_265/8%)] text-[oklch(0.72_0.18_265)]"
                  : "border-transparent text-white/25 hover:text-white/55",
              )}
            >
              <file.icon
                className={cn(
                  "h-3 w-3 flex-shrink-0",
                  isActive
                    ? "text-[oklch(0.6_0.15_265)]"
                    : file.iconColor + "/50",
                )}
              />
              {node.name}
            </button>
          );
        })}
      </div>

      {/* Body */}
      <div className="flex">
        {/* File tree — desktop */}
        <div className="hidden w-52 flex-shrink-0 border-r border-white/[0.06] md:flex md:flex-col">
          <div className="border-b border-white/[0.04] px-3 py-2">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/18">
              Explorer
            </p>
          </div>
          <div className="flex-1 p-2 font-mono">
            {tree.map((node, i) => {
              const indent = node.depth * 12;
              if (node.kind === "folder") {
                const FolderIcon = node.depth === 0 ? FolderOpen : Folder;
                return (
                  <div
                    key={i}
                    style={{ paddingLeft: indent + 6 }}
                    className="flex items-center gap-1.5 rounded py-[3px] text-[11px] text-white/25"
                  >
                    <FolderIcon className="h-3.5 w-3.5 flex-shrink-0 text-amber-500/45" />
                    <span>{node.name}</span>
                  </div>
                );
              }
              const file = files[node.key];
              if (!file) return null;
              const isActive = activeFileKey === node.key;
              return (
                <button
                  key={i}
                  onClick={() => setActiveFileKey(node.key)}
                  style={{ paddingLeft: indent + 6 }}
                  className={cn(
                    "flex w-full items-center gap-1.5 rounded py-[3px] pr-2 text-left text-[11px] transition-colors duration-100",
                    isActive
                      ? "bg-[oklch(0.6_0.15_265/14%)] text-[oklch(0.72_0.18_265)]"
                      : "text-white/35 hover:bg-white/[0.035] hover:text-white/65",
                  )}
                >
                  <file.icon
                    className={cn(
                      "h-3 w-3 flex-shrink-0",
                      isActive ? "text-[oklch(0.6_0.15_265)]" : file.iconColor,
                    )}
                  />
                  <span className="truncate">{node.name}</span>
                  {isActive && (
                    <span className="ml-auto h-1 w-1 rounded-full bg-[oklch(0.6_0.15_265)] flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Code panel */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Breadcrumb + controls */}
          <div className="flex items-center justify-between border-b border-white/[0.05] px-4 py-2">
            <span className="truncate font-mono text-[11px] text-white/25">
              {currentFile.path}
            </span>
            <div className="ml-4 flex flex-shrink-0 items-center gap-3">
              <span className="hidden font-mono text-[10px] text-white/15 sm:block">
                {lineCount} lines
              </span>
              <button
                onClick={handleCopy}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] transition-all duration-150",
                  copied
                    ? "text-emerald-400/70"
                    : "text-white/22 hover:bg-white/[0.05] hover:text-white/55",
                )}
              >
                {copied ? (
                  <Check className="h-3 w-3" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span className="hidden sm:block">
                  {copied ? "Copied" : "Copy"}
                </span>
              </button>
            </div>
          </div>

          {/* Code with line numbers */}
          <div className="overflow-auto" style={{ maxHeight: 440 }}>
            <table className="w-full border-collapse">
              <tbody>
                {currentFile.code.split("\n").map((line, i) => (
                  <tr key={i} className="group">
                    <td className="select-none py-0 pl-4 pr-3 text-right align-top font-mono text-[11px] leading-[1.65] text-white/12 sm:text-xs">
                      {i + 1}
                    </td>
                    <td className="py-0 pl-2 pr-6 align-top font-mono text-[11px] leading-[1.65] sm:text-xs">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: highlight(line || "\u00a0", currentFile.lang),
                        }}
                      />
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="py-4" colSpan={2} />
                </tr>
              </tbody>
            </table>
          </div>

          {/* Status bar */}
          <div className="flex items-center justify-between border-t border-white/[0.04] px-4 py-1.5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] text-white/18">
                {currentFile.lang === "tsx"
                  ? "TypeScript JSX"
                  : currentFile.lang === "ts"
                    ? "TypeScript"
                    : "Prisma Schema"}
              </span>
            </div>
            <span className="font-mono text-[10px] text-white/15">
              feature101 · {activeFeature}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
