import { Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { Heading } from "@/components/heading";
import type { EnvVar } from "@/lib/types";

interface EnvRequirementsProps {
  envVars: EnvVar[];
  className?: string;
}

export function EnvRequirements({ envVars, className }: EnvRequirementsProps) {
  if (!envVars?.length) return null;

  return (
    <div
      className={cn(
        "rounded-xl border border-brand/20 bg-brand/5 p-4",
        className,
      )}
    >
      {/* Header */}
      <div className="mb-4">
        <div className="mb-1 flex items-center gap-2">
          <Info className="h-4 w-4 shrink-0 text-brand" aria-hidden />
          <Heading level={3} className="mt-0 mb-0 text-base text-brand">
            Environment Variables
          </Heading>
        </div>
        <p className="pl-6 text-sm text-muted-foreground">
          Add these to your{" "}
          <code className="font-mono text-foreground">.env</code> before
          installing. The CLI runs Prisma generate and migrate using these
          values during install — add them first, or the install will fail
          partway through.
        </p>
      </div>
      {/* Divider */}
      <div className="mb-4 border-t border-brand/10" />
      {/* Env var rows */}
      <ul className="space-y-4">
        {envVars.map((v) => {
          const isRequired = v.required !== false;
          return (
            <li key={v.key} className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs font-semibold text-foreground">
                  {v.key}
                </code>
                <span
                  className={cn(
                    "rounded px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide",
                    isRequired
                      ? "bg-destructive/10 text-destructive"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  {isRequired ? "required" : "optional"}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {v.description}{" "}
                {v.link && (
                  <a
                    href={v.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand underline-offset-2 hover:underline"
                  >
                    {v.link.label}
                  </a>
                )}
              </p>
              {v.example && (
                <code className="font-mono text-xs text-muted-foreground/50">
                  e.g. {v.example}
                </code>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
