import type { ReactNode } from "react";

export function NumberedSteps({ steps }: { steps: ReactNode[] }) {
  return (
    <div className="space-y-2">
      {steps.map((step, i) => (
        <div
          key={i}
          className="flex items-start gap-3 rounded-lg border border-border/40 bg-card p-3.5"
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 font-mono text-[11px] font-bold text-brand">
            {i + 1}
          </span>
          <span className="text-sm leading-relaxed text-muted-foreground">
            {step}
          </span>
        </div>
      ))}
    </div>
  );
}
