import { Workflow, Boxes, ServerCog, Database } from "lucide-react";

const nodes = [
  {
    label: "HOOK",
    description: "The React hook your components call.",
    icon: Workflow,
    accent: "text-sky-400 border-sky-400/30 bg-sky-400/10",
  },
  {
    label: "STORE",
    description: "Keeps state in sync on the client.",
    icon: Boxes,
    accent: "text-amber-400 border-amber-400/30 bg-amber-400/10",
  },
  {
    label: "SERVER",
    description: "Validates the request, then acts on it.",
    icon: ServerCog,
    accent: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
  },
  {
    label: "DB",
    description: "Your data, written and read via Prisma.",
    icon: Database,
    accent: "text-violet-400 border-violet-400/30 bg-violet-400/10",
  },
];

export function AuthArchitectureFlow() {
  return (
    <div className="flex flex-col items-center px-12">
      {nodes.map((node, i) => (
        <div key={node.label} className="flex flex-col items-center">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border ${node.accent}`}
            >
              <node.icon className="h-5 w-5" />
            </div>
            <div className="max-w-[220px] pt-1">
              <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-mono uppercase tracking-wide text-muted-foreground">
                {node.label}
              </span>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {node.description}
              </p>
            </div>
          </div>
          {i < nodes.length - 1 && (
            <div className="flow-connector my-2 h-10 w-px border-l border-dashed border-border" />
          )}
        </div>
      ))}
    </div>
  );
}
