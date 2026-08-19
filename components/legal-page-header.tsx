"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function LegalPageHeader() {
  const router = useRouter();
  return (
    <div className="flex items-center gap-3 p-6 md:p-10 md:pb-0">
      <button
        onClick={() => router.back()}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-muted px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-muted/70"
      >
        <ArrowLeft className="size-4" />
        Back
      </button>
      <span className="h-4 w-px bg-border" />
      <Link href="/" className="flex items-center">
        <span className="text-lg font-semibold tracking-tight">
          feature
          <span className="font-mono text-brand opacity-100 brightness-125">
            101
          </span>
        </span>
      </Link>
    </div>
  );
}
