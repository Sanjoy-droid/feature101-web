import Link from "next/link";
import { Hash } from "lucide-react";
import { slugify } from "@/lib/slugify";
import { cn } from "@/lib/utils";

interface HeadingProps {
  children: string;
  id?: string;
  level?: 2 | 3;
  className?: string;
}

export function Heading({ children, id, level = 2, className }: HeadingProps) {
  const headingId = id ?? slugify(children);
  const Tag = level === 2 ? "h2" : "h3";

  return (
    <Tag
      id={headingId}
      data-toc="true"
      data-toc-label={children}
      data-toc-level={level}
      className={cn(
        "group flex scroll-mt-24 items-center gap-2 font-semibold tracking-tight",
        level === 2 ? "mt-10 mb-4 text-2xl" : "mt-8 mb-3 text-xl",
        className,
      )}
    >
      {children}
      <Link
        href={`#${headingId}`}
        aria-label={`Link to ${children}`}
        className="opacity-0 transition-opacity group-hover:opacity-100"
      >
        <Hash className="h-4 w-4 text-muted-foreground/50 hover:text-brand" />
      </Link>
    </Tag>
  );
}
