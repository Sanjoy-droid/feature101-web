import Link from "next/link";
import { Binary, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4">
      <div className="flex items-center gap-2">
        <Binary className="h-8 w-8 text-brand" />
        <span className="text-xl font-semibold tracking-tight">feature101</span>
      </div>
      <div className="text-center">
        <h1 className="text-7xl font-bold tracking-tighter text-brand">404</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          This page doesn&apos;t exist. Maybe the feature hasn&apos;t been built
          yet.
        </p>
      </div>
      <div className="flex gap-3">
        <Button asChild variant="outline">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Home
          </Link>
        </Button>
        <Button
          asChild
          className="bg-brand text-brand-foreground hover:bg-brand/90"
        >
          <Link href="/docs/features">Browse Features</Link>
        </Button>
      </div>
    </div>
  );
}
