import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAdjacentNav } from "@/lib/registry";

export function NavArrows({ pathname }: { pathname: string }) {
  const { prev, next } = getAdjacentNav(pathname);

  return (
    <div className="flex items-center gap-1.5">
      {prev ? (
        <Link
          href={prev.href}
          aria-label={`Previous: ${prev.title}`}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
        </Link>
      ) : (
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 bg-card text-muted-foreground/30">
          <ArrowLeft className="h-3.5 w-3.5" />
        </span>
      )}
      {next ? (
        <Link
          href={next.href}
          aria-label={`Next: ${next.title}`}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      ) : (
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 bg-card text-muted-foreground/30">
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      )}
    </div>
  );
}
