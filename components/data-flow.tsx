import { type LucideIcon } from "lucide-react";

interface LayerDef {
  tag: string;
  label: string;
  icon: LucideIcon;
  caption: string;
}

interface DataFlowProps {
  layers: LayerDef[];
}

export function DataFlow({ layers }: DataFlowProps) {
  return (
    <div className="rounded-xl border border-brand/10 bg-card/60 p-6">
      {/* Desktop: horizontal flow with animated traveling dot */}
      <div className="relative hidden md:block">
        <div className="absolute inset-x-0 top-6 h-px bg-border" />
        <div className="absolute top-5 h-2 w-2 rounded-full bg-brand animate-[flow-dot_3.5s_ease-in-out_infinite]" />
        <div
          className="grid"
          style={{ gridTemplateColumns: `repeat(${layers.length}, 1fr)` }}
        >
          {layers.map((l) => {
            const Icon = l.icon;
            return (
              <div
                key={l.tag}
                className="flex flex-col items-center gap-3 px-2 text-center"
              >
                <div
                  className={`fp-tag tag-${l.tag} relative z-10 flex h-12 w-12 items-center justify-center rounded-full border bg-card`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <span
                    className={`fp-tag tag-${l.tag} inline-block rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide`}
                  >
                    {l.tag}
                  </span>
                  <p className="mx-auto max-w-[9rem] text-xs leading-snug text-muted-foreground">
                    {l.caption}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile: stacked steps, no horizontal squeeze */}
      <div className="space-y-4 md:hidden">
        {layers.map((l, i) => {
          const Icon = l.icon;
          const isLast = i === layers.length - 1;
          return (
            <div key={l.tag} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={`fp-tag tag-${l.tag} flex h-9 w-9 shrink-0 items-center justify-center rounded-full border`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                {!isLast && <div className="mt-1 w-px flex-1 bg-border" />}
              </div>
              <div className="pb-2">
                <span
                  className={`fp-tag tag-${l.tag} inline-block rounded-md px-2 py-0.5 text-xs font-bold`}
                >
                  {l.tag}
                </span>
                <p className="mt-1 text-sm text-muted-foreground">
                  {l.caption}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
