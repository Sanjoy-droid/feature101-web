"use client";
import { Check, ChevronDown, ChevronUp, Copy } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  oneDark,
  oneLight,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const COLLAPSE_THRESHOLD = 16;

interface CodeBlockProps {
  code: string;
  filename?: string;
  language?: string;
  className?: string;
  collapsible?: boolean;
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
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const mounted = useIsMounted();
  const { resolvedTheme } = useTheme();

  const lineCount = code.split("\n").length;
  const shouldCollapse = collapsible && lineCount > COLLAPSE_THRESHOLD;
  const isCollapsed = shouldCollapse && !expanded;

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 800);
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border bg-card",
        className,
      )}
    >
      {filename && (
        <div className="flex items-center justify-between border-b border-border/50 bg-muted/30 px-4 py-2.5">
          <span className="font-mono text-xs text-muted-foreground">
            {filename}
          </span>
          <button
            onClick={copyToClipboard}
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
        {!filename && (
          <button
            onClick={copyToClipboard}
            className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-md bg-background/60 text-muted-foreground backdrop-blur-sm transition-colors hover:bg-muted hover:text-foreground"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-brand" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        )}

        {/* Code content with collapse */}
        <div
          className={cn(
            "relative transition-[max-height] duration-300 ease-in-out",
            isCollapsed && "max-h-[380px] overflow-hidden",
          )}
        >
          {!mounted ? (
            <pre className="overflow-x-auto p-4">
              <code className="font-mono text-sm text-muted-foreground">
                {code}
              </code>
            </pre>
          ) : language === "bash" ? (
            <pre className="overflow-x-auto p-4">
              <code className="font-mono text-sm text-muted-foreground">
                {code}
              </code>
            </pre>
          ) : (
            <SyntaxHighlighter
              language={language}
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
              }}
              codeTagProps={{
                style: {
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.875rem",
                },
              }}
            >
              {code}
            </SyntaxHighlighter>
          )}

          {/* Gradient fade overlay */}
          {isCollapsed && (
            <div className="code-collapse-gradient absolute inset-x-0 bottom-0 h-24 pointer-events-none" />
          )}
        </div>

        {/* Expand / Collapse button */}
        {shouldCollapse && (
          <div className="border-t border-border/50">
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex w-full items-center justify-center gap-1.5 py-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-brand cursor-pointer"
            >
              {expanded ? (
                <>
                  Collapse
                  <ChevronUp className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  View code
                  <ChevronDown className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
