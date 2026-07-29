import { DocsLayout } from "@/components/docs-layout";
import { Skeleton } from "@/components/ui/skeleton";

export default function FeatureLoading() {
  return (
    <DocsLayout>
      <div className="space-y-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5">
          <Skeleton className="h-4 w-10" />
          <span className="text-muted-foreground/40">/</span>
          <Skeleton className="h-4 w-16" />
          <span className="text-muted-foreground/40">/</span>
          <Skeleton className="h-4 w-24" />
        </div>

        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <Skeleton className="h-9 w-48" />
            <Skeleton className="h-9 w-9 rounded-md" />
          </div>
          <Skeleton className="h-6 w-full max-w-lg" />

          {/* deps chips */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Skeleton className="h-3.5 w-3.5 rounded-full" />
            <Skeleton className="h-5 w-16 rounded-md" />
            <Skeleton className="h-5 w-20 rounded-md" />
            <Skeleton className="h-5 w-14 rounded-md" />
          </div>
        </div>

        {/* Preview */}
        <div className="space-y-3">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-96 w-full rounded-xl" />
        </div>

        {/* Install */}
        <div className="space-y-3">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-11 w-full rounded-lg" />
        </div>

        {/* Import */}
        <div className="space-y-3">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-10 w-2/3 rounded-lg" />
        </div>

        {/* Data flow */}
        <div className="space-y-3">
          <Skeleton className="h-3 w-20" />
          <div className="grid gap-3 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-xl" />
            ))}
          </div>
        </div>

        {/* Code */}
        <div className="space-y-3">
          <Skeleton className="h-9 w-full rounded-lg" />
          <Skeleton className="h-72 w-full rounded-xl" />
        </div>
      </div>
    </DocsLayout>
  );
}
