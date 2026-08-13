import { LegalPageHeader } from "@/components/legal-page-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — feature101",
  description: "Terms governing use of feature101 and feature101 Pro.",
};

export default function TermsPage() {
  return (
    <div className="min-h-svh">
      <LegalPageHeader />

      <div className="container max-w-3xl py-10 md:py-14">
        <h1 className="text-3xl font-semibold tracking-tight">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated: August 13, 2026
        </p>

        <div className="mt-10 space-y-10 text-base leading-relaxed text-muted-foreground">
          <section>
            <p>
              feature101 is built and run by an individual developer,{" "}
              <a
                href="https://twitter.com/Sanjoy_droid"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline underline-offset-2"
              >
                @Sanjoy_droid
              </a>
              , not a registered company. By using the site, CLI, or purchasing
              a Pro license, you agree to these terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">
              What feature101 is
            </h2>
            <p className="mt-3">
              feature101 is a registry of full-stack code primitives (component
              + hook + store + server action + database schema) accessed via a
              CLI. Running{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
                npx feature101@latest add &lt;feature&gt;
              </code>{" "}
              copies generated source files into your own project.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">
              License grant
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">
                  Generated code is yours.
                </strong>{" "}
                Once a feature is scaffolded into your project, you own that
                copy outright and may modify, distribute, or use it commercially
                with no attribution required.
              </li>
              <li>
                <strong className="text-foreground">
                  The CLI and registry itself
                </strong>{" "}
                (the tool, the site, the underlying registry infrastructure)
                remain the property of feature101 and are licensed, not sold, to
                you for the purpose of generating code into your own projects.
              </li>
              <li>
                A Pro license unlocks access to premium features in the registry
                via your license key. The key is personal to your account and
                shouldn&apos;t be shared or resold.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">Billing</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">Pro Lifetime</strong> —
                one-time payment, perpetual access to Pro features under your
                account. No recurring charge.
              </li>
              <li>
                <strong className="text-foreground">Pro Yearly</strong> —
                recurring annual subscription, auto-renews unless cancelled
                before the renewal date. Cancelling stops future renewal; access
                continues until the current period ends.
              </li>
              <li>
                All payments are processed by{" "}
                <strong className="text-foreground">Dodo Payments</strong>,
                acting as Merchant of Record. Dodo handles billing, tax
                collection, and card data — we never receive or store your
                payment details.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">Refunds</h2>
            <p className="mt-3">
              Refunds aren&apos;t automatic or guaranteed on a fixed schedule.
              If something isn&apos;t working out, reach out at{" "}
              <a
                href="mailto:contact@feature101.dev"
                className="text-foreground underline underline-offset-2"
              >
                contact@feature101.dev
              </a>{" "}
              and refund requests are considered case by case. Refund processing
              itself happens through Dodo Payments. An approved refund sets your
              license status to Refunded and disables the associated license
              key.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">
              Acceptable use
            </h2>
            <p className="mt-3">
              Don&apos;t attempt to circumvent license-key gating, share a Pro
              license key across unrelated accounts, or misuse the CLI/registry
              infrastructure (e.g. excessive automated scraping). We reserve the
              right to revoke access for abuse.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">
              No warranty / limitation of liability
            </h2>
            <p className="mt-3">
              feature101 is provided &quot;as is,&quot; without warranty of any
              kind. Generated code is a starting point — you&apos;re responsible
              for reviewing, testing, and securing it before using it in
              production. To the maximum extent permitted by law, feature101 and
              its operator aren&apos;t liable for any indirect, incidental, or
              consequential damages arising from use of the site, CLI, or
              generated code.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">Changes</h2>
            <p className="mt-3">
              These terms may be updated as the product evolves. Continued use
              after changes take effect constitutes acceptance of the updated
              terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">
              Governing law
            </h2>
            <p className="mt-3">
              These terms are governed by the laws of India, without regard to
              conflict of law principles.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">Contact</h2>
            <p className="mt-3">
              Questions about these terms:{" "}
              <a
                href="mailto:contact@feature101.dev"
                className="text-foreground underline underline-offset-2"
              >
                contact@feature101.dev
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
