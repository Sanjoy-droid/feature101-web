export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-brand sm:text-sm">
      <span className="h-px w-4 bg-brand/50 rounded-full" />
      {children}
      <span className="h-px w-4 bg-brand/50 rounded-full" />
    </p>
  );
}
