"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Copy, FileText } from "lucide-react";

interface CopyPageMenuProps {
  slug: string;
}

export function CopyPageMenu({ slug }: CopyPageMenuProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const markdownUrl = `/api/features/${slug}/markdown`;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleCopy() {
    try {
      const res = await fetch(markdownUrl);
      const text = await res.text();
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // TODO: wire to react-hot-toast for an error state
    }
    setOpen(false);
  }

  function handleViewMarkdown() {
    window.open(markdownUrl, "_blank");
    setOpen(false);
  }

  return (
    <div ref={menuRef} className="relative inline-flex shrink-0">
      <div className="flex items-center rounded-lg border border-border/60 bg-card">
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-l-lg px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-brand" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          {copied ? "Copied" : "Copy Page"}
        </button>
        <div className="h-4 w-px bg-border/60" />
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="More copy options"
          className="flex items-center rounded-r-lg px-2 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-1.5 w-56 overflow-hidden rounded-lg border border-border/60 bg-card shadow-lg">
          <button
            onClick={handleViewMarkdown}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <FileText className="h-4 w-4" />
            View as Markdown
          </button>
          {/* Phase 2: Open in ChatGPT / Claude / Perplexity go here */}
        </div>
      )}
    </div>
  );
}
