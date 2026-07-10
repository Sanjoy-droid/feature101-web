"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Sparkles, FileText } from "lucide-react";
import {
  OpenAI,
  Claude,
  Perplexity,
  Grok,
  Gemini,
  Mistral,
} from "@lobehub/icons";

interface OpenInAiMenuProps {
  slug: string;
}

function buildPrompt(pageUrl: string) {
  return `I'm looking at this feature101 documentation: ${pageUrl}. Help me understand how to use it, explain the code, and help me debug integration issues if I run into any.`;
}

const providers = [
  {
    label: "ChatGPT",
    Icon: OpenAI,
    build: (pageUrl: string) =>
      `https://chatgpt.com/?hints=search&q=${encodeURIComponent(buildPrompt(pageUrl))}`,
  },
  {
    label: "Claude",
    Icon: Claude,
    build: (pageUrl: string) =>
      `https://claude.ai/new?q=${encodeURIComponent(buildPrompt(pageUrl))}`,
  },
  {
    label: "Perplexity",
    Icon: Perplexity,
    build: (pageUrl: string) =>
      `https://www.perplexity.ai/search/new?q=${encodeURIComponent(buildPrompt(pageUrl))}`,
  },
  {
    label: "Grok",
    Icon: Grok,
    build: (pageUrl: string) =>
      `https://grok.com/?q=${encodeURIComponent(buildPrompt(pageUrl))}`,
  },
  //   label: "Gemini",
  //   Icon: Gemini,
  //   build: (pageUrl: string) =>
  //     `https://gemini.google.com/app?q=${encodeURIComponent(buildPrompt(pageUrl))}`,
  // },
  {
    label: "Mistral",
    Icon: Mistral,
    build: (pageUrl: string) =>
      `https://chat.mistral.ai/chat?q=${encodeURIComponent(buildPrompt(pageUrl))}`,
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

  function pageUrl() {
    return `${window.location.origin}/docs/features/${slug}`;
  }

  // async function handleCopyMarkdown() {
  //   const res = await fetch(`/docs/features/${slug}.md`);
  //   const text = await res.text();
  //   await navigator.clipboard.writeText(text);
  //   setOpen(false);
  // }
  //
  return (
    <div ref={menuRef} className="relative inline-flex shrink-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded-lg border border-border/60 bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <Sparkles className="h-3.5 w-3.5 text-brand" />
        Open in AI
        <ChevronDown className="h-3.5 w-3.5" />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-1.5 w-52 overflow-hidden rounded-lg border border-border/60 bg-card py-1 shadow-lg">
          {/* <button */}
          {/*   onClick={handleCopyMarkdown} */}
          {/*   className="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" */}
          {/* > */}
          {/*   <FileText className="h-4 w-4" /> */}
          {/*   Copy as Markdown */}
          {/* </button> */}
          <div className="my-1 border-t border-border/60" />
          {providers.map(({ label, Icon, build }) => (
            <a
              key={label}
              href={build(pageUrl())}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Icon size={16} />
              Open in {label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
