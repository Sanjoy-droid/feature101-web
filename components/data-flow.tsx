import { Fragment } from "react";
import { type LucideIcon, ArrowRight } from "lucide-react";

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
  const gridTemplateColumns = layers.map(() => "48px").join(" 1fr ");

  return (
    <div className="rounded-xl border border-brand/10 bg-card/60 p-6">
      <div
        className="hidden items-start px-6 md:grid"
        style={{ gridTemplateColumns }}
      >
        {layers.map((l, i) => {
          const Icon = l.icon;
          const isLast = i === layers.length - 1;
          return (
            <Fragment key={l.tag}>
              <div className="flex flex-col items-center gap-3">
                <div
                  className={`fp-tag tag-${l.tag} flex h-12 w-12 shrink-0 items-center justify-center rounded-full border bg-card transition-colors hover:border-current`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="w-20 space-y-1 text-center">
                  <span
                    className={`fp-tag tag-${l.tag} inline-block rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide`}
                  >
                    {l.tag}
                  </span>
                  <p className="text-xs leading-snug text-muted-foreground">
                    {l.caption}
                  </p>
                </div>
              </div>
              {!isLast && (
                <div className="flex items-center gap-1 pt-6">
                  <div className="h-0 flex-1 border-t-2 border-dashed border-brand/50" />
                  <ArrowRight className="h-4 w-4 shrink-0 text-brand/70" />
                  <div className="h-0 flex-1 border-t-2 border-dashed border-brand/50" />
                </div>
              )}
            </Fragment>
          );
        })}
      </div>

      {/* Mobile: stacked steps */}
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
                {!isLast && (
                  <div className="mt-1 w-px flex-1 border-l-2 border-dashed border-brand/50" />
                )}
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
