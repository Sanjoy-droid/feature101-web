import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { Hash } from "lucide-react";
import { slugify } from "@/lib/slugify";

interface SectionLabelProps {
  icon?: LucideIcon;
  children: React.ReactNode;
  id?: string;
}

export function SectionLabel({ icon: Icon, children, id }: SectionLabelProps) {
  const headingId =
    id ?? (typeof children === "string" ? slugify(children) : undefined);

  return (
    <h2
      id={headingId}
      data-toc={headingId ? "true" : undefined}
      data-toc-label={headingId ? String(children) : undefined}
      className="group flex scroll-mt-24 items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
    >
      {Icon && <Icon className="h-3 w-3" />}
      {children}
      {headingId && (
        <Link
          href={`#${headingId}`}
          aria-label={`Link to ${children}`}
          className="opacity-0 transition-opacity group-hover:opacity-100"
        >
          <Hash className="h-3 w-3 text-muted-foreground/60 hover:text-brand" />
        </Link>
      )}
    </h2>
  );
}
