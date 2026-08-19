import type { LucideIcon } from "lucide-react";

export interface ProcessStep {
  icon: LucideIcon;
  step: string;
  title: string;
  desc: string;
}

export function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  return (
    <div className="relative">
      {steps.map((item, i) => (
        <div key={item.step} className="flex gap-4 pb-5 last:pb-0">
          <div className="flex shrink-0 flex-col items-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-brand/30 bg-brand/8 font-mono text-xs font-bold text-brand">
              {item.step}
            </div>
            {i < steps.length - 1 && (
              <div className="mt-1 w-px flex-1 bg-gradient-to-b from-brand/20 to-transparent min-h-8" />
            )}
          </div>
          <div className="space-y-1 pt-1">
            <div className="flex items-center gap-2">
              <item.icon className="h-3.5 w-3.5 text-brand" />
              <h4 className="text-sm font-semibold">{item.title}</h4>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {item.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
