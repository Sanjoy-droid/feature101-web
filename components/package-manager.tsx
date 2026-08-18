"use client";

import { Check, Copy, Lock } from "lucide-react";
import { SiNpm, SiPnpm, SiYarn } from "react-icons/si";
import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePackageManager } from "@/lib/use-package-manager";
import type { PackageManager } from "@/lib/use-package-manager";

const PACKAGE_MANAGERS: PackageManager[] = ["pnpm", "npm", "yarn", "bun"];
const PM_COMMANDS: Record<PackageManager, (slug: string) => string> = {
  pnpm: (slug) => `pnpm dlx feature101@latest add ${slug}`,
  npm: (slug) => `npx feature101@latest add ${slug}`,
  yarn: (slug) => `yarn dlx feature101@latest add ${slug}`,
  bun: (slug) => `bunx --bun feature101@latest add ${slug}`,
};

const PM_ICONS: Partial<
  Record<PackageManager, React.ComponentType<{ className?: string }>>
> = {
  pnpm: SiPnpm,
  npm: SiNpm,
  yarn: SiYarn,
};

const PM_ICON_COLORS: Partial<Record<PackageManager, string>> = {
  pnpm: "text-[#F69220]",
  npm: "text-[#b82f2e]",
  yarn: "text-[#2C8EBB]",
};

interface PackageManagerCommandProps {
  slug: string;
  className?: string;
  locked?: boolean;
}

export function PackageManagerCommand({
  slug,
  className,
  locked = false,
}: PackageManagerCommandProps) {
  const [active, setActive] = usePackageManager();
  const [copied, setCopied] = useState(false);
  const command = PM_COMMANDS[active](slug);

  const copy = async () => {
    if (locked) return;
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={cn("overflow-hidden rounded-xl border bg-card", className)}>
      {/* Tab bar */}
      <div className="flex items-center gap-3 border-b border-border/50 bg-muted/30 px-3 py-2">
        {active === "bun" ? (
          // eslint-disable-next-line @next/next/no-img-element -- external brand SVG, not an optimizable local asset
          <img
            src="/icons/bun.svg"
            alt=""
            width={14}
            height={14}
            className="mr-1 h-3.5 w-3.5 shrink-0"
            aria-hidden
          />
        ) : (
          PM_ICONS[active] &&
          (() => {
            const Icon = PM_ICONS[active]!;
            return (
              <Icon
                className={cn(
                  "mr-1 h-3.5 w-3.5 shrink-0",
                  PM_ICON_COLORS[active],
                )}
                aria-hidden
              />
            );
          })()
        )}
        {PACKAGE_MANAGERS.map((pm) => (
          <button
            key={pm}
            onClick={() => setActive(pm)}
            className={cn(
              "rounded-md px-2.5 py-1 text-sm font-medium transition-colors",
              active === pm
                ? "bg-primary text-primary-foreground shadow-sm ring-1 ring-border/50"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {pm}
          </button>
        ))}
        <button
          onClick={copy}
          disabled={locked}
          className="ml-auto flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40 disabled:hover:bg-transparent"
          aria-label="Copy command"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-brand" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Command / Locked state */}
      {locked ? (
        <div className="flex items-center justify-between gap-3 px-4 py-3.5">
          <span className="flex items-center gap-2 font-mono text-sm text-muted-foreground/60">
            <Lock className="h-3.5 w-3.5" />
            {PM_COMMANDS[active]("").replace("  ", " ")} ••••••
          </span>
          <Link
            href="/pricing"
            className="shrink-0 text-xs font-medium text-brand hover:underline"
          >
            Unlock
          </Link>
        </div>
      ) : (
        <pre className="overflow-x-auto px-4 py-3.5">
          <code className="font-mono text-sm text-muted-foreground">
            {command}
          </code>
        </pre>
      )}
    </div>
  );
}
