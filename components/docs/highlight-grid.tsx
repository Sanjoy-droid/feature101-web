import type { LucideIcon } from "lucide-react";

export interface Highlight {
  icon: LucideIcon;
  label: string;
  desc: string;
}

export function HighlightGrid({ items }: { items: Highlight[] }) {
  return (
    <div className="mt-2 grid gap-3 sm:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="space-y-3 rounded-xl border border-border/60 bg-card p-5"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand/20 bg-brand/8">
              <item.icon className="h-4 w-4 text-brand" />
            </div>
            <h3 className="text-sm font-semibold">{item.label}</h3>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {item.desc}
          </p>
        </div>
      ))}
    </div>
  );
}
