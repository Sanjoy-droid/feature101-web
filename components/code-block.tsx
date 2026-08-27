"use client";

import { Check, ChevronDown, ChevronUp, Copy } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  oneDark,
  oneLight,
} from "react-syntax-highlighter/dist/esm/styles/prism";

import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import javascript from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import jsx from "react-syntax-highlighter/dist/esm/languages/prism/jsx";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import markdown from "react-syntax-highlighter/dist/esm/languages/prism/markdown";
import css from "react-syntax-highlighter/dist/esm/languages/prism/css";

SyntaxHighlighter.registerLanguage("tsx", tsx);
SyntaxHighlighter.registerLanguage("typescript", typescript);
SyntaxHighlighter.registerLanguage("javascript", javascript);
SyntaxHighlighter.registerLanguage("jsx", jsx);
SyntaxHighlighter.registerLanguage("json", json);
SyntaxHighlighter.registerLanguage("markdown", markdown);
SyntaxHighlighter.registerLanguage("css", css);

import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const COLLAPSE_THRESHOLD = 16;
const COLLAPSED_HEIGHT = "380px";
const EXPANDED_MAX_HEIGHT = "500px"; // scrollable cap — tweak to taste

interface CodeBlockProps {
  code: string;
  filename?: string;
  language?: string;
  className?: string;
  collapsible?: boolean;
  /** Bleed past the prose column's max-width on large screens. */
  wide?: boolean;
}

function useIsMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function CodeBlock({
  code,
  filename,
  language = "typescript",
  className,
  collapsible = false,
  wide = false,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const mounted = useIsMounted();
  const { resolvedTheme } = useTheme();

  const lineCount = code.split("\n").length;
  const shouldCollapse = collapsible && lineCount > COLLAPSE_THRESHOLD;
  const isCollapsed = shouldCollapse && !expanded;

  const normalizeLanguage = (lang: string): string => {
    const map: Record<string, string> = {
      ts: "typescript",
      js: "javascript",
      prisma: "typescript",
      bash: "bash",
      sh: "bash",
      md: "markdown",
    };
    return map[lang] ?? lang;
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const codeContent =
    !mounted || language === "bash" || language === "sh" ? (
      <pre className="overflow-x-auto p-4">
        <code className="font-mono text-sm text-muted-foreground">{code}</code>
      </pre>
    ) : (
      <div
        className="overflow-x-auto scrollbar-thin scrollbar-track-transparent
  scrollbar-thumb-rounded-full scrollbar-thumb-zinc-400
  dark:scrollbar-thumb-zinc-700"
      >
        <SyntaxHighlighter
          language={normalizeLanguage(language)}
          style={resolvedTheme === "dark" ? oneDark : oneLight}
          showLineNumbers={!!filename}
          lineNumberStyle={{
            minWidth: "2.5em",
            paddingRight: "1em",
            color:
              resolvedTheme === "dark"
                ? "rgba(255,255,255,0.15)"
                : "rgba(0,0,0,0.15)",
            fontSize: "0.75rem",
            userSelect: "none",
          }}
          customStyle={{
            margin: 0,
            borderRadius: 0,
            background: "transparent",
            padding: "1rem",
            overflow: "visible", // 👈 wrapper div above owns horizontal scroll now
          }}
          codeTagProps={{
            style: {
              fontFamily: "var(--font-mono)",
              fontSize: "0.875rem",
              whiteSpace: "pre", // 👈 prevents wrapping so the scroll container above actually engages
            },
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    );

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border bg-card",
        wide && "lg:-mx-8 xl:-mx-16",
        className,
      )}
    >
      {/* Header with filename + copy */}
      {filename && (
        <div className="flex items-center justify-between border-b border-border/50 bg-muted/30 px-4 py-2.5">
          <span className="font-mono text-sm text-muted-foreground">
            {filename}
          </span>
          <button
            onClick={copyToClipboard}
            aria-label={copied ? "Copied" : "Copy code"}
            className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-brand" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      )}

      <div className="relative">
        {/* Floating copy button (no filename) */}
        {!filename && (
          <button
            onClick={copyToClipboard}
            aria-label={copied ? "Copied" : "Copy code"}
            className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-md bg-background/60 text-muted-foreground backdrop-blur-sm transition-colors hover:bg-muted hover:text-foreground"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-brand" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        )}

        {isCollapsed ? (
          // ── COLLAPSED: fixed height, overflow hidden, gradient fade ──
          <div
            className="relative overflow-hidden"
            style={{ maxHeight: COLLAPSED_HEIGHT }}
          >
            {codeContent}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-card to-transparent" />
          </div>
        ) : shouldCollapse ? (
          // ── EXPANDED (was collapsible): scrollable with max height ──
          <div
            className="overflow-auto scrollbar-thin scrollbar-track-transparent 
  scrollbar-thumb-rounded-full scrollbar-thumb-zinc-400        
  dark:scrollbar-thumb-zinc-700"
            style={{ maxHeight: EXPANDED_MAX_HEIGHT }}
          >
            {codeContent}
          </div>
        ) : (
          // ── NOT COLLAPSIBLE: render normally ──
          codeContent
        )}
      </div>

      {/* Toggle button */}
      {shouldCollapse && (
        <div className="border-t border-border/50">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex w-full items-center justify-center gap-1.5 py-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-brand cursor-pointer"
          >
            {expanded ? (
              <>
                Collapse <ChevronUp className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                View code <ChevronDown className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
