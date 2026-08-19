import { LegalPageHeader } from "@/components/legal-page-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — feature101",
  description: "How feature101 collects, uses, and protects your data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-svh">
      <LegalPageHeader />

      <div className="container max-w-3xl py-10 md:py-14">
        <h1 className="text-3xl font-semibold tracking-tight">
          Privacy Policy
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
              What we collect
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">Email address</strong> —
                collected when you sign in via magic link (Better Auth). Used
                solely to authenticate you and deliver the sign-in link.
              </li>
              <li>
                <strong className="text-foreground">
                  Account &amp; license data
                </strong>{" "}
                — user ID, session tokens, and (if you purchase Pro) your
                license key and plan status.
              </li>
              <li>
                <strong className="text-foreground">Payment data</strong> —
                handled entirely by Dodo Payments. We never see or store your
                card details. We receive only confirmation of payment, your
                email, and a Dodo-issued customer/payment ID.
              </li>
              <li>
                <strong className="text-foreground">
                  Basic technical data
                </strong>{" "}
                — IP address and user agent may be logged as part of session
                security (standard Better Auth behavior).
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">
              What we don&apos;t do
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>No advertising or tracking cookies.</li>
              <li>
                No marketing emails — transactional email (magic link sign-in)
                only, sent via Resend.
              </li>
              <li>
                We don&apos;t sell or share your data with third parties beyond
                what&apos;s needed to run the service (listed below).
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">
              Third-party processors
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">Dodo Payments</strong> —
                payment processing and billing (Merchant of Record).
              </li>
              <li>
                <strong className="text-foreground">Neon</strong> — PostgreSQL
                database hosting (EU, eu-west-2).
              </li>
              <li>
                <strong className="text-foreground">Vercel</strong> —
                application hosting.
              </li>
              <li>
                <strong className="text-foreground">Resend</strong> —
                transactional email delivery (magic link sign-in only).
              </li>
              <li>
                <strong className="text-foreground">
                  Google Search Console
                </strong>{" "}
                — used only for site verification and search indexing insight;
                does not set tracking cookies on your browser.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">Cookies</h2>
            <p className="mt-3">
              We use a single functional session cookie (set by Better Auth) to
              keep you signed in. It&apos;s not used for tracking or
              advertising.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">
              Data retention &amp; deletion
            </h2>
            <p className="mt-3">
              Your data is retained as long as your account exists. To request
              deletion of your account and associated data, email{" "}
              <a
                href="mailto:contact@feature101.dev"
                className="text-foreground underline underline-offset-2"
              >
                contact@feature101.dev
              </a>
              . Requests are typically processed within a few days.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">
              Your rights
            </h2>
            <p className="mt-3">
              You can request access to, correction of, or deletion of your
              personal data at any time by contacting us at the email above. If
              you&apos;re in the EU/UK, this includes rights under GDPR; we
              honor equivalent requests for all users regardless of location.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">
              Changes to this policy
            </h2>
            <p className="mt-3">
              This policy may be updated as the product evolves. Material
              changes will be reflected by updating the &quot;Last updated&quot;
              date above.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-foreground">Contact</h2>
            <p className="mt-3">
              Questions about this policy:{" "}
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
