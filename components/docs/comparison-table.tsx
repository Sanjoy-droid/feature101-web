interface ComparisonRow {
  label: string;
  shadcn: string;
  f101: string;
}

const rows: ComparisonRow[] = [
  {
    label: "What it drops",
    shadcn: "UI component",
    f101: "Full-stack feature",
  },
  {
    label: "Covers",
    shadcn: "Styling + accessibility",
    f101: "UI → Hook → Store → API → DB",
  },
  { label: "You own the code", shadcn: "✓ Yes", f101: "✓ Yes" },
  { label: "Database layer", shadcn: "—", f101: "Prisma model + migration" },
  {
    label: "State management",
    shadcn: "—",
    f101: "Zustand + optimistic updates",
  },
  { label: "Server mutations", shadcn: "—", f101: "Server Actions included" },
];

export function ComparisonTable() {
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-border/50 bg-muted/30">
              <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground" />
              <th className="px-4 py-2.5 text-left text-sm font-semibold tracking-wider text-muted-foreground">
                shadcn/ui
              </th>
              <th className="px-4 py-2.5 text-left text-sm font-semibold tracking-wider text-brand">
                feature101
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.label}
                className="border-b border-border/30 last:border-0"
              >
                <td className="px-4 py-3 font-medium text-foreground/80">
                  {row.label}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {row.shadcn}
                </td>
                <td className="px-4 py-3 font-medium text-brand">{row.f101}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
