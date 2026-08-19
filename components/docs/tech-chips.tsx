export function TechChips({
  items,
  variant = "brand",
}: {
  items: string[];
  variant?: "brand" | "muted";
}) {
  const className =
    variant === "brand"
      ? "tech-chip inline-flex items-center rounded-lg border border-brand/30 bg-brand/8 px-3 py-1.5 text-sm font-medium text-brand"
      : "tech-chip inline-flex items-center rounded-lg border border-border/60 bg-muted/40 px-3 py-1.5 text-sm font-medium text-foreground/70";

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className={className}>
          {item}
        </span>
      ))}
    </div>
  );
}
