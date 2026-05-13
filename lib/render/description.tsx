// lib/utils.ts
export function renderDescriptionWithLinks(
  description: string,
  links?: Record<string, string>,
): React.ReactNode {
  if (!links || Object.keys(links).length === 0) return description;

  const entries = Object.entries(links).sort(
    (a, b) => b[0].length - a[0].length,
  );
  let parts: (string | React.ReactNode)[] = [description];

  for (const [text, href] of entries) {
    parts = parts.flatMap((part, partIdx) => {
      if (typeof part !== "string") return [part];
      const segments = part.split(text);
      return segments.flatMap(
        (seg, i) =>
          (i < segments.length - 1
            ? [
                seg,

                <a
                  key={`${text}-${partIdx}-${i}`}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 decoration-muted-foreground/40 hover:decoration-foreground transition-colors"
                >
                  {text}
                </a>,
              ]
            : [seg]) as (string | React.ReactNode)[],
      );
    }) as (string | React.ReactNode)[];
  }
  return <>{parts}</>;
}
