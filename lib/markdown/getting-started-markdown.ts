export function buildGettingStartedMarkdown(): string {
  const lines: string[] = [];

  lines.push("# Introduction", "");
  lines.push(
    "A registry of production-ready, full-stack primitives for Next.js — not just components, but complete vertical slices: UI, hook, store, server action, and database model. Copy them in. You own every line.",
    "",
  );

  lines.push("## Quick Start", "");
  lines.push("```bash", "npx feature101@latest add follow", "```", "");
  lines.push(
    "That's it. 10 files, a Prisma model, optimistic updates, and a ready-to-import component — installed in ~30 seconds.",
    "",
  );

  lines.push("## What is feature101?", "");
  lines.push(
    "Think of it like shadcn/ui — but instead of dropping a Button into your project, it drops an entire production-ready feature. Not just the UI. The hook, the store, the server action, the database model. All of it.",
    "",
  );
  lines.push(
    "| | shadcn/ui | feature101 |",
    "|---|---|---|",
    "| What it drops | UI component | Full-stack feature |",
    "| Covers | Styling + accessibility | UI → Hook → Store → API → DB |",
    "| You own the code | Yes | Yes |",
    "| Database layer | — | Prisma model + migration |",
    "| State management | — | Zustand + optimistic updates |",
    "| Server mutations | — | Server Actions included |",
    "",
  );

  lines.push("## Philosophy", "");
  lines.push(
    "**You own the code.** Files are copied directly into your project. No npm package to update, no breaking changes to absorb, no runtime you don't control.",
    "",
  );
  lines.push(
    "**No magic, no black boxes.** Same patterns you'd write yourself — React hooks, Zustand stores, Server Actions, Prisma models. You just don't write them from scratch every time.",
    "",
  );
  lines.push(
    "**Inspired by shadcn/ui.** Same copy-paste philosophy, one level up: full-stack feature slices instead of UI components. shadcn/ui handles your design system, feature101 handles your features.",
    "",
  );

  lines.push("## Tech Stack", "");
  lines.push("Bring a Next.js app with:", "");
  lines.push("- Next.js 14+ (App Router)", "- TypeScript", "- PostgreSQL", "");
  lines.push("Installed automatically as needed:", "");
  lines.push(
    "- Zustand",
    "- Prisma",
    "- Server Actions",
    "- shadcn/ui",
    "- lucide-react",
    "",
  );

  return lines.join("\n");
}
