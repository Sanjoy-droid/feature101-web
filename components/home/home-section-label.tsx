// components/home/home-section-label.tsx
import type { LucideIcon } from "lucide-react";

export function HomeSectionLabel({
  icon: Icon,
  children,
}: {
  icon?: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <p className="mb-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-brand sm:text-sm">
      <span className="h-px w-4 bg-brand/50 rounded-full" />
      {Icon && <Icon className="h-3.5 w-3.5" />}
      {children}
      <span className="h-px w-4 bg-brand/50 rounded-full" />
    </p>
  );
}
