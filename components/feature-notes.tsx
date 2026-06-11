interface FeatureNotesProps {
  notes: string[];
}

export function FeatureNotes({ notes }: FeatureNotesProps) {
  return (
    <div className="space-y-3">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Notes
      </h2>
      <div className="border-l-3 border-blue-500/40 pl-3 space-y-1">
        {notes.map((note, i) => (
          <p key={i} className="text-sm text-muted-foreground leading-relaxed">
            {note}
          </p>
        ))}
      </div>
    </div>
  );
}
