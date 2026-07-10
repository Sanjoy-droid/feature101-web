"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";

interface OpenInAiMenuProps {
  slug: string;
}

const providers = [
  {
    label: "Open in ChatGPT",
    build: (url: string) =>
      `https://chatgpt.com/?hints=search&q=${encodeURIComponent(
        `Read ${url} so I can ask questions about it.`,
      )}`,
  },
  {
    label: "Open in Claude",
    build: (url: string) =>
      `https://claude.ai/new?q=${encodeURIComponent(
        `Read ${url} so I can ask questions about it.`,
      )}`,
  },
  {
    label: "Open in Perplexity",
    build: (url: string) =>
      `https://www.perplexity.ai/search/new?q=${encodeURIComponent(
        `Read ${url} so I can ask questions about it.`,
      )}`,
  },
];

export function OpenInAiMenu({ slug }: OpenInAiMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function markdownUrl() {
    return `${window.location.origin}/api/features/${slug}/markdown`;
  }

  return (
    <div ref={menuRef} className="relative inline-flex shrink-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded-lg border border-border/60 bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        Open in AI
        <ChevronDown className="h-3.5 w-3.5" />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-1.5 w-56 overflow-hidden rounded-lg border border-border/60 bg-card shadow-lg">
          {providers.map((p) => (
            <a
              key={p.label}
              href={p.build(markdownUrl())}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {p.label}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
