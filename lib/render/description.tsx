// lib/utils.ts (or inline in your feature page)
export function renderDescriptionWithLinks(
  description: string,
  links?: Record<string, string>,
): React.ReactNode {
  if (!links || Object.keys(links).length === 0) return description;

  // Sort longest first so "Better Auth" matches before "Auth"
  const entries = Object.entries(links).sort(
    (a, b) => b[0].length - a[0].length,
  );

  let parts: (string | React.ReactNode)[] = [description];

  for (const [text, href] of entries) {
    parts = parts.flatMap((part, partIdx) => {
      if (typeof part !== "string") return [part];
      const segments = part.split(text);
      return segments.flatMap((seg, i) =>
        i < segments.length - 1
          ? [
              seg,

              <a
                key={`${text}-${partIdx}-${i}`}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-4 decoration-primary/40 transition-colors duration-150 hover:decoration-primary"
              >
                {text}
              </a>,
            ]
          : [seg],
      );
    });
  }

  return <>{parts}</>;
}

{
  /* <Link */
}
{
  /*   href="https://ui.shadcn.com" */
}
{
  /*   target="_blank" */
}
{
  /*   rel="noopener noreferrer" */
}
{
  /*   className="font-medium text-primary underline underline-offset-4 decoration-primary/40 transition-colors duration-150 hover:decoration-primary" */
}
{
  /* > */
}
{
  /*   shadcn/ui */
}
{
  /* </Link>{" "} */
}
