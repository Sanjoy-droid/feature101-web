"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Copy, Check, FileText } from "lucide-react";
import { OpenAI, Claude, Perplexity, Grok, Mistral } from "@lobehub/icons";

interface OpenInAiMenuProps {
  pagePath: string; // e.g. "/docs/getting-started" or "/docs/features/auth"
  markdown: string;
  markdownHref?: string; // optional dedicated markdown route; falls back to a blob
  locked?: boolean; // true for premium features — forces a live fetch instead of the static shell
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
  {
    label: "Mistral",
    Icon: Mistral,
    build: (pageUrl: string) =>
      `https://chat.mistral.ai/chat?q=${encodeURIComponent(buildPrompt(pageUrl))}`,
  },
];

export function OpenInAiMenu({
  pagePath,
  markdown,
  markdownHref,
  locked = false,
}: OpenInAiMenuProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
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
    return `${window.location.origin}${pagePath}`;
  }

  function handleViewMarkdown() {
    const url =
      locked && markdownHref
        ? `${window.location.origin}${markdownHref}`
        : URL.createObjectURL(new Blob([markdown], { type: "text/markdown" }));
    window.open(url, "_blank", "noopener,noreferrer");
    setOpen(false);
  }

  async function handleCopyMarkdown() {
    const content =
      locked && markdownHref
        ? await fetch(markdownHref).then((r) => r.text())
        : markdown;
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div ref={menuRef} className="relative inline-flex shrink-0">
      <div className="flex items-center overflow-hidden rounded-lg border border-border/60 bg-card">
        {/* Left: copy action */}
        <button
          onClick={handleCopyMarkdown}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          <span className="grid">
            <span className="invisible col-start-1 row-start-1">Copy Page</span>
            <span className="col-start-1 row-start-1">
              {copied ? "Copied" : "Copy Page"}
            </span>
          </span>
        </button>

        {/* Divider */}
        <div className="h-4 w-px bg-border/60" />

        {/* Right: dropdown toggle */}
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Open in AI"
          className="flex items-center px-2 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-1.5 w-52 overflow-hidden rounded-lg border border-border/60 bg-card py-1 shadow-lg">
          <button
            onClick={handleViewMarkdown}
            className="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <FileText className="h-4 w-4" />
            View as Markdown
          </button>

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
