"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

const COMMAND = "npx feature101@latest add copy-to-clipboard";

export default function SudoCopyToClipboard() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(COMMAND);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="mx-4 flex max-w-full items-center gap-3 rounded-lg border border-border bg-background py-2 pl-4 pr-2">
      <code className="overflow-x-auto whitespace-nowrap text-sm">
        {COMMAND}
      </code>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={copied ? "Copied" : "Copy to clipboard"}
        onClick={copy}
      >
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      </Button>
    </div>
  );
}
