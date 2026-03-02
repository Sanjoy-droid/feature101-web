import Link from "next/link";
import {
  ArrowRight,
  Terminal,
  Package,
  Zap,
  Code2,
  GitPullRequestCreateArrow,
  Blocks,
  Copy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { CodeBlock } from "@/components/code-block";

export default function Home() {
  console.log("hi");
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border/50">
          <div className="dot-grid absolute inset-0" />
          <div className="relative container flex flex-col items-center justify-center gap-6 pb-16 pt-20 md:pb-24 md:pt-32">
            {/* Badge */}
            <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 text-sm text-brand">
              <Blocks className="h-3.5 w-3.5" />
              <span className="font-medium">
                Not UI components — full-stack features
              </span>
            </div>

            <div className="animate-fade-in-up-delay-1 flex max-w-[800px] flex-col items-center gap-4 text-center">
              <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl lg:leading-[1.05]">
                Ship features,
                <br />
                <span className="text-brand">not boilerplate.</span>
              </h1>
              <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl">
                Production-ready primitives with hooks, server actions, Zustand
                stores, and MongoDB schemas. Copy into your project and
                customize freely.
              </p>
            </div>

            <div className="animate-fade-in-up-delay-2 flex flex-col items-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-brand text-brand-foreground hover:bg-brand/90 glow-button h-12 px-8 text-base font-medium"
              >
                <Link href="/docs/getting-started">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="h-12 px-8 text-base"
              >
                <Link href="/docs/features">Browse Features</Link>
              </Button>
            </div>

            <div className="animate-fade-in-up-delay-3 mt-2 w-full max-w-[520px]">
              <CodeBlock
                code={`npx feature101@latest add like`}
                language="bash"
              />
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="container py-16 md:py-24">
          <div className="mb-12 text-center">
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-brand">
              Why feature101
            </p>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              Everything you need, nothing you don&apos;t.
            </h2>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            <div className="card-hover group relative overflow-hidden rounded-xl border bg-card p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Package className="h-5 w-5" />
              </div>
              <div className="mt-5">
                <h3 className="font-semibold tracking-tight">
                  Complete Features
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Not just components. Full-stack primitives with hooks, server
                  actions, Zustand stores, and MongoDB schemas.
                </p>
              </div>
            </div>
            <div className="card-hover group relative overflow-hidden rounded-xl border bg-card p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Code2 className="h-5 w-5" />
              </div>
              <div className="mt-5">
                <h3 className="font-semibold tracking-tight">Own Your Code</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Code is copied to your project. No dependencies, no lock-in.
                  Customize everything to fit your needs.
                </p>
              </div>
            </div>
            <div className="card-hover group relative overflow-hidden rounded-xl border bg-card p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Zap className="h-5 w-5" />
              </div>
              <div className="mt-5">
                <h3 className="font-semibold tracking-tight">
                  Optimistic Updates
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Built-in Zustand stores with optimistic updates. Instant UI
                  feedback, seamless user experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Start */}
        <section className="border-t border-border/50 bg-muted/30">
          <div className="container py-16 md:py-24">
            <div className="mx-auto max-w-2xl">
              <div className="mb-10 text-center">
                <p className="mb-2 text-sm font-medium uppercase tracking-widest text-brand">
                  Quick Start
                </p>
                <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                  Two steps. That&apos;s it.
                </h2>
              </div>
              <div className="space-y-6">
                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-bold text-brand-foreground">
                      1
                    </span>
                    <span className="text-sm font-medium">Add a feature</span>
                  </div>
                  <CodeBlock
                    code={`npx feature101@latest add like`}
                    language="bash"
                  />
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-bold text-brand-foreground">
                      2
                    </span>
                    <span className="text-sm font-medium">Import and use</span>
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
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50">
        <div className="container flex flex-col items-center justify-between gap-4 py-8 md:h-16 md:flex-row md:py-0">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <GitPullRequestCreateArrow className="h-4 w-4 text-brand" />
            <span className="font-medium">feature101</span>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            Built for developers who ship fast.
          </p>
        </div>
      </footer>
    </div>
  );
}
