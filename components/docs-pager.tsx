"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAdjacentNav } from "@/lib/registry";

export function DocsPager() {
  const pathname = usePathname();
  const { prev, next } = getAdjacentNav(pathname);

  if (!prev && !next) return null;

  return (
    <div className="flex flex-row items-center justify-between gap-4 pt-10">
      {prev ? (
        <Link
          href={prev.href}
          className="group flex items-center gap-1.5 rounded-lg border border-border/60 bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-muted-foreground" />
          {prev.title}
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={next.href}
          className="group flex items-center gap-1.5 rounded-lg border border-border/60 bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {next.title}
          <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
        </Link>
      ) : (
        <div />
      )}
    </div>
  );
}
