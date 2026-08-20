import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { Hash } from "lucide-react";
import { slugify } from "@/lib/slugify";

interface SectionLabelProps {
  icon?: LucideIcon;
  children: React.ReactNode;
  id?: string;
  label?: string; // explicit TOC label, for when children isn't a plain string
}

export function SectionLabel({
  icon: Icon,
  children,
  id,
  label,
}: SectionLabelProps) {
  const tocLabel =
    label ?? (typeof children === "string" ? children : undefined);
  const headingId = id ?? (tocLabel ? slugify(tocLabel) : undefined);

  if (!headingId) {
    return (
      <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-heading-link">
        {Icon && <Icon className="h-4 w-4 text-muted-foreground/60" />}
        {children}
      </h2>
    );
  }

  return (
    <h2
      id={headingId}
      data-toc="true"
      data-toc-label={tocLabel}
      className="scroll-mt-24 text-xl font-bold tracking-tight"
    >
      <Link
        href={`#${headingId}`}
        className="group inline-flex items-center gap-2 text-heading-link no-underline decoration-heading-link decoration-2 underline-offset-4 hover:underline"
      >
        {Icon && <Icon className="h-4 w-4 text-muted-foreground/60" />}
        <span>{children}</span>
        <Hash className="h-4 w-4 text-muted-foreground/50 opacity-0 transition-opacity group-hover:opacity-100" />
      </Link>
    </h2>
  );
}
