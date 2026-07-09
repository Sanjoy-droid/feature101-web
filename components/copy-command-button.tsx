"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CopyCommandButtonProps {
  command: string;
  label?: string;
  className?: string;
  variant?: "button" | "icon" | "inline";
}

export function CopyCommandButton({
  command,
  label = "Copy",
  className,
  variant = "button",
}: CopyCommandButtonProps) {
  const [copied, setCopied] = useState(false);
  const resetTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimeoutRef.current !== null) {
        window.clearTimeout(resetTimeoutRef.current);
      }
    };
  }, []);

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);

      if (resetTimeoutRef.current !== null) {
        window.clearTimeout(resetTimeoutRef.current);
      }

      resetTimeoutRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  if (variant === "inline") {
    return (
      <button
        onClick={copyCommand}
        className={cn(
          "inline-flex h-9 w-full items-center gap-2 rounded-lg px-3 py-1 font-mono text-xs transition-all",
          "border border-border/70 bg-background text-muted-foreground",
          "hover:border-brand/25 hover:text-foreground",
          "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand/30",
          className,
        )}
      >
        <Terminal className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" />
        <span className="flex-1 truncate text-left">{command}</span>
        {copied ? (
          <Check className="h-3.5 w-3.5 shrink-0 text-brand" />
        ) : (
          <Copy className="h-3.5 w-3.5 shrink-0 opacity-40" />
        )}
      </button>
    );
  }

  if (variant === "icon") {
    return (
      <button
        onClick={copyCommand}
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 bg-background/80 text-muted-foreground transition-all hover:border-brand/30 hover:text-brand",
          className,
        )}
        aria-label={copied ? "Copied!" : `Copy: ${command}`}
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-brand" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </button>
    );
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={copyCommand}
      className={cn(
        "h-8 rounded-lg border-border/60 bg-background/80 px-3 text-xs text-muted-foreground shadow-none transition-all hover:bg-background hover:text-foreground",
        copied && "border-brand/30 text-brand",
        className,
      )}
      aria-label={copied ? "Copied!" : `Copy command: ${command}`}
    >
      {copied ? (
        <>
          <Check className="mr-1.5 h-3.5 w-3.5" />
          Copied
        </>
      ) : (
        <>
          <Copy className="mr-1.5 h-3.5 w-3.5" />
          {label}
        </>
      )}
    </Button>
  );
}
