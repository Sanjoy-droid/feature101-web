import Link from "next/link";
import {
  ArrowRight,
  Terminal,
  Package,
  Zap,
  Code2,
  GitPullRequestCreateArrow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { CodeBlock } from "@/components/code-block";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="container flex flex-col items-center justify-center gap-4 pb-8 pt-6 md:py-10">
          <div className="flex max-w-[980px] flex-col items-center gap-2 text-center">
            <h1 className="text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:leading-[1.1]">
              Full-stack features for your app.
              <br className="hidden sm:inline" />
              Copy. Paste. Ship.
            </h1>
            <p className="max-w-[750px] text-lg text-muted-foreground sm:text-xl">
              Production-ready primitives for likes, bookmarks, comments, and
              more. Not UI components — complete features with hooks, server
              actions, and database schemas.
            </p>
          </div>
          <div className="flex gap-4">
            <Button asChild>
              <Link href="/docs/getting-started">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/docs/features">Browse Features</Link>
            </Button>
          </div>
          <div className="mt-4 w-full max-w-[600px]">
            {/* <div className="rounded-lg border bg-muted/50 px-4 py-3"> */}
            {/*   <code className="font-mono text-sm"> */}
            {/*     npx feature101@latest add like */}
            {/*   </code> */}
            {/* </div> */}

            <CodeBlock
              code={`npx feature101@latest add like`}
              language="bash"
            />
          </div>
        </section>

        {/* Features Grid */}
        <section className="container py-8 md:py-12">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            <div className="relative overflow-hidden rounded-lg border bg-background p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border bg-muted">
                <Package className="h-6 w-6" />
              </div>
              <div className="mt-4">
                <h3 className="font-semibold">Complete Features</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Not just components. Full-stack primitives with hooks, server
                  actions, Zustand stores, and MongoDB schemas.
                </p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-lg border bg-background p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border bg-muted">
                <Code2 className="h-6 w-6" />
              </div>
              <div className="mt-4">
                <h3 className="font-semibold">Own Your Code</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Code is copied to your project. No dependencies, no lock-in.
                  Customize everything to fit your needs.
                </p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-lg border bg-background p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border bg-muted">
                <Zap className="h-6 w-6" />
              </div>
              <div className="mt-4">
                <h3 className="font-semibold">Optimistic Updates</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Built-in Zustand stores with optimistic updates. Instant UI
                  feedback, seamless user experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Start */}
        <section className="container py-8 md:py-12">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-center text-2xl font-bold">Quick Start</h2>
            <div className="space-y-4">
              <div className="mb-2 text-sm font-medium text-muted-foreground">
                1. Add a feature
              </div>
              <CodeBlock
                code={`npx feature101@latest add like`}
                language="bash"
              />

              <div className="mb-2 text-sm font-medium text-muted-foreground">
                2. Import and use
              </div>

              <CodeBlock
                code={`import { LikeButton } from "@/features/like";

<LikeButton
  userId="user_123"
  targetId="post_123"
  targetType="post"
/>`}
                language="typescript"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-14 md:flex-row">
          <div className="flex items-center gap-2 text-sm text-muted-foreground ">
            <GitPullRequestCreateArrow className="h-4 w-4" />
            <span>feature101</span>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            Built for developers who ship fast.
          </p>
        </div>
      </footer>
    </div>
  );
}
