interface FeatureNotesProps {
  notes: string[];
}

function renderNote(text: string) {
  const parts = text.split(
    /(<\/?[a-zA-Z][a-zA-Z0-9]*\s*\/?>|\/[a-zA-Z0-9\-_.]+(?:\/[a-zA-Z0-9\-_.]+)*)/g,
  );
  return parts.map((part, i) =>
    part.startsWith("/") || part.startsWith("<") ? (
      <code
        key={i}
        className="text-xs font-mono bg-muted px-1 py-0.5 rounded text-foreground"
      >
        {part}
      </code>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export function FeatureNotes({ notes }: FeatureNotesProps) {
  return (
    <div className="space-y-3">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        PostInstall Notes
      </h2>
      <div className="rounded-md border-l-[3px] border-blue-500/40 pl-4 py-3 space-y-1 bg-[oklch(0.16_0.02_289.19)]">
        {notes.map((note, i) => (
          <p key={i} className="text-sm text-muted-foreground leading-relaxed">
            {renderNote(note)}
          </p>
        ))}
      </div>
    </div>
  );
}
