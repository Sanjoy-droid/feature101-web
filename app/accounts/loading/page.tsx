import { Skeleton } from "@/components/ui/skeleton";

export default function AccountLoading() {
  return (
    <main className="min-h-screen bg-background py-20 px-4">
      <div className="mx-auto max-w-lg space-y-8">
        <div className="space-y-1.5">
          <Skeleton className="h-9 w-32" />
          <Skeleton className="h-5 w-48" />
        </div>
      </div>
    </main>
  );
}
