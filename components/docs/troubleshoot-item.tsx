import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";

export function TroubleshootItem({
  error,
  cause,
  fix,
}: {
  error: string;
  cause: ReactNode;
  fix: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border/60 bg-card">
      <div className="flex items-center gap-2 border-b border-border/50 bg-muted/30 px-4 py-2.5">
        <AlertCircle className="h-3.5 w-3.5 text-destructive" />
        <code className="font-mono text-sm font-medium text-destructive">
          {error}
        </code>
      </div>
      <div className="space-y-1.5 px-4 py-3">
        <p className="text-xs text-muted-foreground">
          <span className="font-semibold text-foreground/70">Cause:</span>{" "}
          {cause}
        </p>
        <p className="text-xs text-muted-foreground">
          <span className="font-semibold text-foreground/70">Fix:</span> {fix}
        </p>
      </div>
    </div>
  );
}
