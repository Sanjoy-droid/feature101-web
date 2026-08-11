"use client";

import { useState } from "react";
import { Check, Copy, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
//import { regenerateLicenseKeyAction } from "@/lib/pro.actions";

export function LicenseKeyCard({ licenseKey }: { licenseKey: string }) {
  const [key, setKey] = useState(licenseKey);
  const [copied, setCopied] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCopy() {
    await navigator.clipboard.writeText(key);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleRegenerate() {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    setIsRegenerating(true);
    setError(null);
    try {
      // const result = await regenerateLicenseKeyAction();
      // setKey(result.key);
      setConfirming(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to regenerate key.",
      );
    } finally {
      setIsRegenerating(false);
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-8 space-y-5">
      <div className="space-y-1.5">
        <h2 className="text-lg font-semibold">License key</h2>
        <p className="text-[15px] text-muted-foreground">
          Paste this into your project&apos;s{" "}
          <code className="text-sm bg-muted px-1 py-0.5 rounded">.env</code> as{" "}
          <code className="text-sm bg-muted px-1 py-0.5 rounded">
            FEATURE101_KEY
          </code>{" "}
          to install premium primitives.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <code className="flex-1 text-sm bg-muted rounded-lg px-3 py-2.5 font-mono truncate">
          {key}
        </code>
        <Button variant="outline" size="icon" onClick={handleCopy}>
          {copied ? (
            <Check className="h-4 w-4" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </Button>
      </div>

      <div className="flex flex-col gap-2 pt-2 border-t">
        <Button
          variant={confirming ? "destructive" : "outline"}
          size="sm"
          onClick={handleRegenerate}
          disabled={isRegenerating}
          className="w-fit"
        >
          <RotateCw className="h-3.5 w-3.5 mr-1.5" />
          {isRegenerating
            ? "Regenerating..."
            : confirming
              ? "Confirm — old key stops working immediately"
              : "Regenerate key"}
        </Button>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>
    </div>
  );
}
