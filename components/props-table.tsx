import { SectionLabel } from "@/components/section-label";
import { Table2 } from "lucide-react";

import { PropDefinition } from "@/lib/types";

interface PropsTableProps {
  props: PropDefinition[];
}

export function PropsTable({ props }: PropsTableProps) {
  return (
    <div className="space-y-3">
      <SectionLabel icon={Table2}>Props</SectionLabel>
      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border/50 bg-muted/30">
                <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Prop
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Type
                </th>
                <th className="hidden px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:table-cell">
                  Default
                </th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              {props.map((prop) => (
                <tr
                  key={prop.name}
                  className="border-b border-border/30 last:border-0"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <code className="rounded-md bg-brand/10 px-1.5 py-0.5 font-mono text-sm font-medium text-brand">
                        {prop.name}
                      </code>
                      {prop.required && (
                        <span className="text-[10px] font-medium text-destructive">
                          *
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm text-muted-foreground">
                      {prop.type}
                    </code>
                  </td>
                  <td className="hidden px-4 py-3 sm:table-cell">
                    {prop.default ? (
                      <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm text-muted-foreground">
                        {prop.default}
                      </code>
                    ) : (
                      <span className="text-xs text-muted-foreground/40">
                        &mdash;
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm leading-relaxed text-muted-foreground">
                    {prop.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
