interface FeatureNotesProps {
  notes: string[];
}

export function FeatureNotes({ notes }: FeatureNotesProps) {
  return (
    <div className="space-y-3">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Usage
      </h2>
      <div className="rounded-md border-l-[3px] border-blue-500/40 pl-4 py-3 space-y-1 bg-[oklch(0.16_0.02_289.19)]">
        {notes.map((note, i) => (
          <p key={i} className="text-sm text-muted-foreground leading-relaxed">
            {note}
          </p>
        ))}
      </div>
    </div>
  );
}
