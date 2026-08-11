import {
  FileCode,
  Code2,
  Clock,
  Zap,
  Terminal,
  CheckCircle2,
  Package,
  Sparkles,
} from "lucide-react";
import { AnimateIn } from "@/components/animate-in";
import { CodeBlock } from "@/components/code-block";
import { manualSteps } from "@/lib/homepage-data";
import { HomeSectionLabel } from "./home-section-label";

export function BeforeAfter() {
  const totalLines = manualSteps.reduce((sum, s) => sum + s.lines, 0);

  return (
    <section className="border-t border-border/50">
      <div className="container py-12 md:py-20">
        <AnimateIn>
          <div className="mb-8 text-center md:mb-12">
            <HomeSectionLabel>
              Why <span className="normal-case">feature101</span>
            </HomeSectionLabel>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
              Stop rebuilding the same patterns
            </h2>
          </div>
        </AnimateIn>
        <AnimateIn delay={100}>
          <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2 md:gap-6">
            <div className="panel-manual rounded-xl border p-4 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted shrink-0">
                  <FileCode className="h-4 w-4 text-muted-foreground" />
                </div>
                <h3 className="text-sm font-semibold text-foreground/60">
                  The manual way
                </h3>
              </div>
              <div className="manual-rows-group space-y-1.5">
                {manualSteps.map((step) => (
                  <div
                    key={step.file}
                    className="manual-file-row flex items-center justify-between rounded-lg bg-background/50 px-2.5 py-1.5 sm:px-3 sm:py-2 transition-all duration-150"
                  >
                    <span className="font-mono text-[11px] text-muted-foreground sm:text-xs">
                      {step.file}
                    </span>
                    <span className="ml-2 shrink-0 text-[11px] text-muted-foreground/50 sm:text-xs">
                      ~{step.lines} lines
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border/50 pt-4 sm:gap-4">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground/60">
                  <FileCode className="h-3.5 w-3.5" />
                  <span>{manualSteps.length} files</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground/60">
                  <Code2 className="h-3.5 w-3.5" />
                  <span>~{totalLines} lines</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground/60">
                  <Clock className="h-3.5 w-3.5" />
                  <span>~2 hours</span>
                </div>
              </div>
            </div>

            <div className="panel-feature101 rounded-xl border bg-card p-4 overflow-hidden sm:p-6 lg:w-120 flex flex-col">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 shrink-0">
                  <Zap className="h-4 w-4 text-brand" />
                </div>
                <h3 className="text-sm font-semibold">The feature101 way</h3>
              </div>
              <div className="min-w-0 flex-1 space-y-3 sm:space-y-4">
                <CodeBlock
                  code="npx feature101@latest add follow"
                  language="bash"
                />
                <CodeBlock
                  code={`import { FollowButton } from "@/features/follow"

<FollowButton
  targetUserId="user_xyz"
  showCount={true}
/>`}
                  language="tsx"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border/50 pt-4 sm:gap-4">
                <div className="flex items-center gap-1.5 text-xs text-brand">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>1 command</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-brand">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>30 seconds</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-brand">
                  <Package className="h-3.5 w-3.5" />
                  <span>You own it</span>
                </div>
                <div
                  className="ml-auto flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium"
                  style={{
                    background: "oklch(0.55 0.18 150 / 12%)",
                    color: "oklch(0.6 0.18 150)",
                    border: "1px solid oklch(0.55 0.18 150 / 20%)",
                  }}
                >
                  <Sparkles className="h-3 w-3" />
                  Save ~2 hours
                </div>
              </div>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
