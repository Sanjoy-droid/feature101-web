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
      <div className="mb-4">
        <div className="mb-1 flex items-center gap-2">
          <Info className="h-4 w-4 shrink-0 text-blue-400" aria-hidden />
          <span className="text-base font-medium text-blue-400">
            Before you run the command
          </span>
        </div>
        <p className="pl-6 text-sm text-muted-foreground">
          The CLI runs Prisma migrations during install. If these aren&apos;t in
          your <code className="font-mono text-foreground">.env</code> file
          first, the install will fail halfway through.
        </p>
      </div>

      {/* Divider */}
      <div className="mb-4 border-t border-blue-500/10" />

      {/* Env var rows */}
      <ul className="space-y-4">
        {envVars.map((v) => {
          const isRequired = v.required !== false;

          return (
            <li key={v.key} className="flex flex-col gap-1.5">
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
              <p className="text-xs text-muted-foreground">
                {v.description}{" "}
                {v.link && (
                  <a
                    href={v.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 underline-offset-2 hover:underline"
                  >
                    {v.link.label}
                  </a>
                )}
              </p>

              {/* Example value */}
              {v.example && (
                <code className="font-mono text-xs text-muted-foreground/50">
                  e.g. {v.example}
                </code>
              )}

              {/* howTo — runnable command with copy */}
              {/* {v.howTo && ( */}
              {/*   <> */}
              {/*     <p className="text-xs text-muted-foreground/70"> */}
              {/*       Don&apos;t have one? Generate it */}
              {/*     </p> */}
              {/*     <div className="flex items-center rounded-md border border-border/40 bg-muted/40 px-2.5 py-1.5"> */}
              {/*       <span className="mr-2 select-none font-mono text-xs text-muted-foreground/50"> */}
              {/*         $ */}
              {/*       </span> */}
              {/*       <code className="flex-1 font-mono text-xs text-foreground"> */}
              {/*         {v.howTo} */}
              {/*       </code> */}
              {/*       <InlineCopyButton text={v.howTo} /> */}
              {/*     </div> */}
              {/*   </> */}
              {/* )} */}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
