# feature101-cli — Build Context

## What is this?

The CLI package published to npm as `feature101`. Developers run:

```bash
npx feature101@latest add <slug>
```

This fetches the feature's registry JSON from `feature101.xyz/api/features/<slug>`,
then scaffolds all files into the user's Next.js project.

---

## Repo Structure

```
feature101-cli/
├── src/
│   ├── commands/
│   │   └── add.ts        # Core install logic
│   ├── utils/
│   │   └── helpers.ts    # getCurrentDir, getLicenseKey, BASE_URL
│   └── index.ts          # CLI entry — Commander setup
├── package.json          # Published as "feature101" on npm
└── tsconfig.json         # ESM, ES2022, bundler moduleResolution
```

---

## Tech Stack

- **TypeScript** (ESM, ES2022)
- **commander** — CLI argument parsing
- **chalk** — terminal color output
- **ora** — spinner
- **fs-extra** — file system operations
- **dotenv** — reads user's .env for FEATURE101_KEY

---

## How `add` Works (step by step)

1. Read `FEATURE101_KEY` from env or user's `.env` (silent — free features just skip it)
2. `GET /api/features/<slug>` from `feature101.xyz` with optional `x-feature101-key` header
3. Handle errors: 403 (premium gate), 404 (not found), other HTTP errors
4. `npm install` runtime deps
5. `npm install --save-dev` dev deps
6. `npx shadcn@latest add <components>` for declared shadcn components
7. Write files — resolve paths via `resolveTargetPath()`:
   - Root-level: `lib/`, `prisma/`, `prisma.config.ts`, `app/`, `proxy.ts`
   - Feature-level: everything else goes to `features/<slug>/`
8. Special case — `prisma/schema.prisma`: merge model blocks, skip if model already exists
9. All other files: skip if exists (never silent overwrite)
10. `npx prisma generate` (with placeholder DATABASE_URL if not set)
11. Run `installCommands` if any (e.g. better-auth setup)
12. `npx prisma migrate dev` — detects fresh vs existing migrations folder
13. Show postInstall steps

---

## Key Types

```typescript
interface FeatureFile {
  path: string;
  content: string;
}

interface FeatureData {
  slug: string;
  name: string;
  description: string;
  dependencies: string[];
  devDependencies?: string[];
  shadcnComponents?: string[];
  installCommands?: string[]; // run after prisma generate
  postInstall: string[];
  files: FeatureFile[];
}
```

---

## Path Resolution Rules

| File path starts with | Resolves to              |
| --------------------- | ------------------------ |
| `lib/`                | `lib/` (project root)    |
| `prisma/`             | `prisma/` (project root) |
| `prisma.config.ts`    | project root             |
| `app/`                | `app/` (project root)    |
| `proxy.ts`            | project root             |
| anything else         | `features/<slug>/`       |

---

## Conflict Handling

| File                   | Strategy                                       |
| ---------------------- | ---------------------------------------------- |
| `prisma/schema.prisma` | Merge model blocks — skip if model name exists |
| `lib/prisma.ts`        | Skip if exists                                 |
| `prisma.config.ts`     | Skip if exists                                 |
| `features/<slug>/**`   | Skip if exists (log warning)                   |

---

## License / Premium Gating

- Free features: no key needed — `x-feature101-key` header is omitted
- Premium features: server returns 403 if key is missing or invalid
- Key is read from: `FEATURE101_KEY` in env or user's `.env`
- Key format: `feat101_...`

---

## Published Package

- npm name: `feature101`
- Current version: `0.1.7`
- Entry point: `dist/index.js` (compiled from `src/index.ts`)
- Build command: `npm run build` → runs `tsc`
- Publish: `npm publish` (triggers `prepublishOnly` → build)

---

## Current Limitations / Known Constraints

- No interactive prompts — no overwrite confirmation yet, just skips with a warning
- No `list` command yet — users browse features at feature101.xyz/features
- No local dev mode — always fetches from the production API
- `BASE_URL` is overridable via `FEATURE101_BASE_URL` env var (useful for local testing against dev server)
