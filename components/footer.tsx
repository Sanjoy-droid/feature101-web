import Link from "next/link";
import { GitPullRequestCreateArrow } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/50">
      <div className="container flex flex-col items-center justify-between gap-4 py-8 md:h-16 md:flex-row md:py-0">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <GitPullRequestCreateArrow className="h-4 w-4 text-brand" />
          <span className="font-medium">feature101</span>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Built for developers who ship fast.
        </p>
      </div>
    </footer>
  );
}
