export interface FileTreeEntry {
  indent: number;
  name: string;
  type: "dir" | "file";
  label: string | null;
  tag: string | null;
}

export function FileTree({
  title,
  entries,
}: {
  title: string;
  entries: FileTreeEntry[];
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border/60 bg-card font-mono text-sm">
      <div className="border-b border-border/60 bg-muted/40 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </div>
      <div className="space-y-0.5 p-4">
        {entries.map((item, i) => (
          <div
            key={i}
            className={`flex items-center gap-2 py-0.5 ${
              item.type === "dir"
                ? "text-muted-foreground"
                : "text-foreground/80"
            }`}
            style={{ paddingLeft: `${item.indent * 1.25}rem` }}
          >
            <span className="select-none text-muted-foreground/40">
              {item.type === "dir" ? "▸" : "├─"}
            </span>
            <span className={item.type === "dir" ? "font-semibold" : ""}>
              {item.name}
            </span>
            {item.label && (
              <span className="ml-1 font-sans text-xs text-muted-foreground/50">
                — {item.label}
              </span>
            )}
            {item.tag && (
              <span className={`fp-tag ml-auto tag-${item.tag}`}>
                {item.tag}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
