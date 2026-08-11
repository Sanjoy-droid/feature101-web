import { AnimateIn } from "@/components/animate-in";
import { CodeBlock } from "@/components/code-block";
import { howItWorksFeatures } from "@/lib/homepage-data";
import { HomeSectionLabel } from "./home-section-label";

export function HowItWorks() {
  return (
    <section className="border-t border-border/50 bg-muted/20">
      <div className="container py-12 md:py-20">
        <AnimateIn>
          <div className="mb-8 text-center md:mb-12">
            <HomeSectionLabel>How it works</HomeSectionLabel>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
              Three steps. Ship in seconds.
            </h2>
          </div>
        </AnimateIn>
        <div className="mx-auto max-w-3xl space-y-6 sm:space-y-8">
          <AnimateIn delay={80}>
            <div className="flex gap-4 sm:gap-5">
              <div className="flex flex-col items-center">
                <span className="step-number-v2 text-xs sm:text-sm">1</span>
                <div className="mt-2 flex-1 w-px step-connector-v2" />
              </div>
              <div className="flex-1 min-w-0 pb-6 sm:pb-8">
                <h3 className="text-sm font-semibold tracking-tight sm:text-base">
                  Pick a feature
                </h3>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  Browse the registry for the primitive you need.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                  {howItWorksFeatures.map((f) => (
                    <span
                      key={f}
                      className="rounded-lg border bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground hover:border-brand/30 hover:text-brand transition-colors duration-150 sm:px-3 sm:py-1.5 sm:text-xs"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={150}>
            <div className="flex gap-4 sm:gap-5">
              <div className="flex flex-col items-center">
                <span className="step-number-v2 text-xs sm:text-sm">2</span>
                <div className="mt-2 flex-1 w-px step-connector-v2" />
              </div>
              <div className="flex-1 min-w-0 pb-6 sm:pb-8">
                <h3 className="text-sm font-semibold tracking-tight sm:text-base">
                  Run one command
                </h3>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  The CLI scaffolds all files and installs dependencies
                  automatically.
                </p>
                <div className="mt-3 sm:mt-4">
                  <CodeBlock
                    code="npx feature101@latest add follow"
                    language="bash"
                  />
                </div>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={220}>
            <div className="flex gap-4 sm:gap-5">
              <div className="flex flex-col items-center">
                <span className="step-number-v2 text-xs sm:text-sm">3</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold tracking-tight sm:text-base">
                  Import and use
                </h3>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  The code is yours. Import the component and start shipping.
                </p>
                <div className="mt-3 sm:mt-4">
                  <CodeBlock
                    code={`import { FollowButton } from "@/features/follow";

export default function Profile() {
  return (
    <FollowButton
      targetUserId="user_xyz"
      showCount={true}
    />
  );
}`}
                    language="tsx"
                  />
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
