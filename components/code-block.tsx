"use client";
import { Check, Copy } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  oneDark,
  oneLight,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
interface CodeBlockProps {
  code: string;
  filename?: string;
  language?: string;
  className?: string;
}
// Hook to detect client-side mount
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
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const mounted = useIsMounted();
  const { resolvedTheme } = useTheme();
  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 800);
  };
  return (
    <div className={cn("relative rounded-lg border bg-muted/50", className)}>
      {filename && (
        <div className="flex items-center justify-between border-b px-4 py-2">
          <span className="font-mono text-sm text-muted-foreground">
            {filename}
          </span>
          <button
            onClick={copyToClipboard}
            className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-muted"
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-500" />
            ) : (
              <Copy className="h-4 w-4 text-muted-foreground" />
            )}
          </button>
        </div>
      )}
      <div className="relative">
        {!filename && (
          <button
            onClick={copyToClipboard}
            className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-md bg-background/80 hover:bg-muted"
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-500" />
            ) : (
              <Copy className="h-4 w-4 text-muted-foreground" />
            )}
          </button>
        )}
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
      </div>
    </div>
  );
}
