"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4">
      <div className="flex items-center gap-2">
        <span className="text-lg font-semibold tracking-tight">
          feature
          <span className="font-mono text-brand tracking-normal">101</span>
        </span>
      </div>
      <div className="text-center">
        <h1 className="text-7xl font-bold tracking-tighter text-brand">
          500
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Something went wrong.
        </p>
      </div>
      <Button onClick={reset} variant="outline">
        Try again
      </Button>
    </div>
  );
}
