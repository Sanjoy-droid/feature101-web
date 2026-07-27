export default function DashboardLoading() {
  return (
    <main className="relative min-h-[calc(100vh-4rem)] px-4 py-16">
      <div className="relative z-10 container max-w-2xl mx-auto space-y-6">
        <div className="space-y-3">
          <div className="h-4 w-48 animate-pulse rounded bg-muted" />
          <div className="h-8 w-64 animate-pulse rounded bg-muted" />
        </div>
        <div className="rounded-xl border border-border bg-card p-8 space-y-4">
          <div className="mx-auto flex size-10 animate-pulse rounded-full bg-muted" />
          <div className="mx-auto h-5 w-48 animate-pulse rounded bg-muted" />
          <div className="mx-auto h-4 w-72 animate-pulse rounded bg-muted" />
          <div className="flex justify-center gap-2 pt-2">
            <div className="h-9 w-28 animate-pulse rounded-md bg-muted" />
            <div className="h-9 w-36 animate-pulse rounded-md bg-muted" />
          </div>
        </div>
      </div>
    </main>
  );
}
