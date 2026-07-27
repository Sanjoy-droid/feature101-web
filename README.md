# feature101 Web

Marketing and documentation site for [feature101](https://www.feature101.dev) — a CLI tool and registry of production-ready, full-stack primitives for Next.js.

Built with **Next.js (App Router)**, **shadcn/ui**, **Tailwind CSS v4**, and **TypeScript**.

## Getting Started

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/              Next.js App Router pages and API routes
components/       React components (UI, home sections, docs, shared)
lib/              Utilities, types, registry, feature loading
content/features/ Source files for each feature in the registry
demos/            Interactive demo components for live previews
public/           Static assets, generated registry JSON
scripts/          Build-time scripts (registry generation)
```

## Key Scripts

| Command | Description |
|---------|-------------|
| `bun dev` | Start development server |
| `bun run build` | Build (generates registry + prisma client + next build) |
| `bun run lint` | Lint all files |
| `bun run generate-registry` | Regenerate public/registry/*.json from feature sources |

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: shadcn/ui (Base UI + Vega preset)
- **Styling**: Tailwind CSS v4, CSS custom properties
- **Auth**: Better Auth (magic link)
- **Payments**: Dodo Payments
- **Database**: Prisma + PostgreSQL
- **Email**: Resend
- **AI**: Vercel AI SDK + Groq
