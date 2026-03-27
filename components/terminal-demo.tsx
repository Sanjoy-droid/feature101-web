"use client";

import { useState, useEffect, useRef } from "react";

const TYPING_SPEED = 50;
const LINE_DELAY = 120;
const PAUSE_AFTER_COMMAND = 600;

const command = "npx feature101@latest add like";

const outputLines = [
  { text: "", type: "blank" as const },
  { text: "  Creating features/like/...", type: "info" as const },
  { text: "", type: "blank" as const },
  { text: "  ✓ index.ts", type: "success" as const },
  {
    text: "  ✓ like.actions.ts        server actions",
    type: "success" as const,
  },
  {
    text: "  ✓ like.hooks.ts          optimistic updates",
    type: "success" as const,
  },
  {
    text: "  ✓ like.store.ts          zustand store",
    type: "success" as const,
  },
  {
    text: "  ✓ like.types.ts          type definitions",
    type: "success" as const,
  },
  { text: "  ✓ components/LikeButton.tsx", type: "success" as const },
  { text: "", type: "blank" as const },
  {
    text: "  ✓ prisma.config.ts       prisma client config",
    type: "success" as const,
  },
  {
    text: "  ✓ prisma/schema.prisma   Like model merged",
    type: "success" as const,
  },
  {
    text: "  ✓ lib/prisma.ts          singleton created",
    type: "success" as const,
  },
  { text: "", type: "blank" as const },
  {
    text: "  Installing @prisma/client zustand lucide-react...",
    type: "info" as const,
  },
  { text: "  ✓ Dependencies installed", type: "success" as const },
  { text: "", type: "blank" as const },
  { text: "  Done. Import and use:", type: "done" as const },
  { text: "", type: "blank" as const },
  {
    text: '  import { LikeButton } from "@/features/like"',
    type: "code" as const,
  },
  { text: "", type: "blank" as const },
  {
    text: '  <LikeButton userId="user_123" targetId="post_789" targetType="post" />',
    type: "code" as const,
  },
];

export function TerminalDemo() {
  const [typedCommand, setTypedCommand] = useState("");
  const [visibleLines, setVisibleLines] = useState(0);
  const [phase, setPhase] = useState<"typing" | "output" | "done">("typing");
  const [cursorVisible, setCursorVisible] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Cursor blink
  useEffect(() => {
    const blink = setInterval(() => {
      setCursorVisible((v) => !v);
    }, 530);
    return () => clearInterval(blink);
  }, []);

  // Type the command
  useEffect(() => {
    if (phase !== "typing") return;
    let i = 0;
    intervalRef.current = setInterval(() => {
      i++;
      setTypedCommand(command.slice(0, i));
      if (i >= command.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setTimeout(() => setPhase("output"), PAUSE_AFTER_COMMAND);
      }
    }, TYPING_SPEED);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [phase]);

  // Output lines one by one
  useEffect(() => {
    if (phase !== "output") return;
    let line = 0;
    intervalRef.current = setInterval(() => {
      line++;
      setVisibleLines(line);
      if (line >= outputLines.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setPhase("done");
      }
    }, LINE_DELAY);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [phase]);

  const cursor = cursorVisible && phase !== "done" ? "▋" : "\u00A0";

  return (
    <div className="terminal-window w-full max-w-[600px]">
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="ml-2 font-mono text-xs text-white/30">terminal</span>
      </div>

      {/* Terminal body */}
      <div className="p-4 font-mono text-[13px] leading-relaxed h-132 sm:h-128 md:h-120 overflow-hidden">
        {/* Command line */}
        <div className="flex">
          <span className="mr-2 select-none text-emerald-400">$</span>
          <span className="text-white/90">{typedCommand}</span>
          <span className="terminal-cursor ml-[1px] text-white/70">
            {cursor}
          </span>
        </div>

        {/* Output */}
        {outputLines.slice(0, visibleLines).map((line, i) => {
          if (line.type === "blank") {
            return <div key={i} className="h-3" />;
          }

          let className = "text-white/50";
          if (line.type === "success") className = "text-emerald-400";
          if (line.type === "done") className = "text-white/90 font-medium";
          if (line.type === "code") className = "text-purple-400";
          if (line.type === "info") className = "text-white/40";

          // Split the success lines to dim the description part
          if (line.type === "success" && line.text.includes("   ")) {
            const parts = line.text.split(/(\s{3,})/);
            return (
              <div key={i} className="terminal-line-appear">
                <span className="text-emerald-400">{parts[0]}</span>
                <span className="text-white/25">{parts.slice(1).join("")}</span>
              </div>
            );
          }

          return (
            <div key={i} className={`terminal-line-appear ${className}`}>
              {line.text}
            </div>
          );
        })}
      </div>
    </div>
  );
}
