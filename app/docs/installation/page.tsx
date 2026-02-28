import { DocsLayout } from "@/components/docs-layout";
import { CodeBlock } from "@/components/code-block";

export default function InstallationPage() {
  return (
    <DocsLayout>
      <div className="space-y-8">
        <div>
          <h1 className="scroll-m-20 text-3xl font-bold tracking-tight">
            Installation
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            How to install and use feature101 in your project.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-emerald/15 pb-2 text-2xl font-semibold tracking-tight">
            Prerequisites
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Before using feature101, make sure you have:
          </p>
          <ul className="ml-6 list-disc space-y-2 text-muted-foreground">
            <li>Next.js 14+ with App Router</li>
            <li>TypeScript configured</li>
            <li>MongoDB database (local or Atlas)</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-emerald/15 pb-2 text-2xl font-semibold tracking-tight">
            Add a Feature
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Use the CLI to add features to your project. Dependencies will be
            installed automatically:
          </p>
          <CodeBlock code="npx feature101@latest add like" language="bash" />
          <p className="leading-relaxed text-muted-foreground">
            This will create the following structure in your project:
          </p>
          <CodeBlock
            code={`features/like/
├── index.ts             # Barrel export
├── like.actions.ts      # Server actions
├── like.hooks.ts        # React hooks
├── like.store.ts        # Zustand store
├── like.model.ts        # MongoDB schema
├── like.types.ts        # TypeScript types
├── README.md            # Documentation
└── components/
    └── LikeButton.tsx   # Ready-to-use component
lib/db.ts                # Database connection
types/global.d.ts        # Mongoose connection caching for dev mode`}
            language="text"
          />
        </div>
        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-emerald/15 pb-2 text-2xl font-semibold tracking-tight">
            Database Connection
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            The CLI will also create a database connection helper at{" "}
            <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm text-emerald">
              lib/db.ts
            </code>{" "}
            if it doesn&apos;t exist. Make sure to set your{" "}
            <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm text-emerald">
              MONGODB_URI
            </code>{" "}
            environment variable:
          </p>
          <CodeBlock
            code="MONGODB_URI=mongodb://localhost:27017/your-database"
            language="bash"
          />
        </div>

        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-emerald/15 pb-2 text-2xl font-semibold tracking-tight">
            Usage
          </h2>
          <p className="leading-relaxed text-muted-foreground">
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
        targetId="post_123"
        targetType="post"
      />
    </article>
  );
}`}
            language="tsx"
          />
        </div>

        <div className="space-y-4">
          <h2 className="scroll-m-20 border-b border-emerald/15 pb-2 text-2xl font-semibold tracking-tight">
            Manual Installation
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Prefer to copy-paste? Each feature page includes all the code files.
            Just copy them into your project and you&apos;re ready to go.
          </p>
        </div>
      </div>
    </DocsLayout>
  );
}
