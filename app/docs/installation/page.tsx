import Link from "next/link";
import { DocsLayout } from "@/components/docs-layout";
import { CodeBlock } from "@/components/code-block";
import { Callout } from "@/components/callout";

export default function InstallationPage() {
  return (
    <DocsLayout>
      <div className="space-y-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link
            href="/docs/getting-started"
            className="transition-colors hover:text-foreground"
          >
            Docs
          </Link>
          <span className="text-muted-foreground/40">/</span>
          <span className="font-medium text-foreground">Installation</span>
        </nav>

        <div>
          <h1 className="scroll-m-20 text-3xl font-bold tracking-tight">
            Installation
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            How to install and use feature101 in your project.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Prerequisites
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Before using feature101, make sure you have:
          </p>
          <ul className="ml-6 list-disc space-y-2 text-muted-foreground">
            <li>Next.js 14+ with App Router</li>
            <li>TypeScript configured</li>
            <li>
              PostgreSQL (features ship with pg-compatible Prisma config —
              adaptable to any Prisma-supported DB)
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Add a Feature
          </h2>
          <p className="leading-relaxed">
            Use the CLI to add features to your project. Dependencies will be
            installed automatically:
          </p>
          <CodeBlock code="npx feature101@latest add like" language="bash" />
          <p className="leading-relaxed">
            This will create the following structure in your project:
          </p>
          <CodeBlock
            code={`features/like/
├── index.ts                  # Barrel export
├── like.actions.ts           # Server actions
├── like.hooks.tsx            # React hooks
├── like.store.ts             # Zustand store
├── like.types.ts             # TypeScript types
└── components/
    └── LikeButton.tsx        # Ready-to-use component

lib/
└── prisma.ts                 # Prisma singleton (shared)

prisma/
└── schema.prisma             # Like model merged

prisma.config.ts              # Prisma config`}
            language="text"
          />
        </div>

        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Database Connection
          </h2>
          <p className="leading-relaxed">
            The CLI will create a Prisma singleton at{" "}
            <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm text-brand">
              lib/prisma.ts
            </code>{" "}
            if it doesn&apos;t exist. Make sure to set your{" "}
            <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm text-brand">
              DATABASE_URL
            </code>{" "}
            environment variable:
          </p>
          <CodeBlock
            code="DATABASE_URL=postgresql://user:password@localhost:5432/mydb"
            language="bash"
          />
          <Callout variant="info" title="PostgreSQL by default">
            Features ship with <code>@prisma/adapter-pg</code> pre-configured
            for PostgreSQL. Since it&apos;s Prisma under the hood, you can adapt
            the config to any supported database — MySQL, SQLite, MongoDB, and
            more.
          </Callout>
          <Callout variant="warning" title="Database URL at install time">
            The CLI runs{" "}
            <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm text-brand">
              prisma db push
            </code>{" "}
            automatically — but only if{" "}
            <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm text-brand">
              DATABASE_URL
            </code>{" "}
            is present in your{" "}
            <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm text-brand">
              .env
            </code>{" "}
            at install time. If you add it later, you must run this manually or
            your app will crash:
            <CodeBlock code="npx prisma db push" language="bash" />
          </Callout>
        </div>

        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Usage
          </h2>
          <p className="leading-relaxed">
            Import and use the feature in your components:
          </p>
          <CodeBlock
            code={`import { LikeButton } from "@/features/like";

export default function PostPage() {
  return (
    <article>
      <h1>My Post</h1>
      <p>Post content...</p>
      
      <LikeButton
        userId="user_123"
        targetId="post_789"
        targetType="post"
      />
    </article>
  );
}`}
            language="tsx"
          />
        </div>

        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-brand/15 pb-2 text-2xl font-semibold tracking-tight">
            Manual Installation
          </h2>
          <p className="leading-relaxed">
            Prefer to copy-paste? Each feature page includes all the code files.
            Just copy them into your project and you&apos;re ready to go.
          </p>
          <Callout variant="tip">
            Visit any feature page to browse and copy individual files. The Code
            tab shows every file with syntax highlighting.
          </Callout>
        </div>
      </div>
    </DocsLayout>
  );
}
