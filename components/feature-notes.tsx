import { SectionLabel } from "@/components/section-label";
import { ListChecks } from "lucide-react";

interface FeatureGuidesProps {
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

export function FeatureGuides({ notes }: FeatureGuidesProps) {
  return (
    <div className="space-y-3">
      <SectionLabel icon={ListChecks}>Postinstall Guides</SectionLabel>
      <ol className="rounded-md border-y border-r border-brand/10 border-l-[3px] border-l-brand/40 pl-4 py-3 space-y-2.5 bg-card">
        {notes.map((note, i) => (
          <li
            key={i}
            className="grid grid-cols-[1.5rem_1fr] gap-x-2.5 text-sm text-muted-foreground leading-relaxed"
          >
            <span className="text-xs font-mono text-brand/70 tabular-nums leading-relaxed">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{renderNote(note)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
