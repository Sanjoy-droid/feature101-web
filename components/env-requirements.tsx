"use client";

import { Check, Copy, Info } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { EnvVar } from "@/lib/types";

interface CopyButtonProps {
  text: string;
}

function InlineCopyButton({ text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 800);
  };

  return (
    <button
      onClick={copy}
      className="ml-1.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-muted-foreground transition-colors hover:text-foreground"
      aria-label={`Copy ${text}`}
    >
      {copied ? (
        <Check className="h-3 w-3 text-brand" />
      ) : (
        <Copy className="h-3 w-3" />
      )}
    </button>
  );
}

interface EnvRequirementsProps {
  envVars: EnvVar[];
  className?: string;
}

export function EnvRequirements({ envVars, className }: EnvRequirementsProps) {
  if (!envVars?.length) return null;

  return (
    <div
      className={cn(
        "rounded-xl border border-blue-500/20 bg-blue-500/5 p-4",
        className,
      )}
    >
      {/* Header */}
      <div className="mb-3 flex items-center gap-2">
        <Info className="h-4 w-4 shrink-0 text-blue-400" aria-hidden />
        <span className="text-sm font-medium text-blue-400">
          Required before install
        </span>
      </div>

      {/* Env var rows */}
      <ul className="space-y-3">
        {envVars.map((v) => {
          const isRequired = v.required !== false;

          return (
            <li key={v.key} className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                {/* Key */}
                <code className="rounded bg-muted/60 px-1.5 py-0.5 font-mono text-xs font-medium text-foreground">
                  {v.key}
                </code>

                {/* Required / Optional badge */}
                <span
                  className={cn(
                    "rounded px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide",
                    isRequired
                      ? "bg-red-500/10 text-red-400"
                      : "bg-muted/60 text-muted-foreground",
                  )}
                >
                  {isRequired ? "required" : "optional"}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-muted-foreground">{v.description}</p>

              {/* Example value */}
              {v.example && (
                <div className="flex items-center">
                  <code className="font-mono text-xs text-muted-foreground/60">
                    e.g. {v.example}
                  </code>
                </div>
              )}

              {/* howTo — runnable command with copy */}
              {v.howTo && (
                <div className="flex items-center rounded-md border border-border/40 bg-muted/40 px-2.5 py-1.5">
                  <span className="mr-2 select-none font-mono text-xs text-muted-foreground/50">
                    $
                  </span>
                  <code className="flex-1 font-mono text-xs text-foreground">
                    {v.howTo}
                  </code>
                  <InlineCopyButton text={v.howTo} />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
