import Link from "next/link";
import { GitPullRequestCreateArrow } from "lucide-react";

const footerLinks = {
  product: [
    { label: "Getting Started", href: "/docs/getting-started" },
    { label: "Installation", href: "/docs/installation" },
    { label: "Features", href: "/docs/features" },
    // { label: "Pricing", href: "/pricing" },
  ],
  resources: [
    // {
    //   label: "GitHub",
    //   href: "https://github.com/feature101",
    //   external: true,
    // },
    {
      label: "npm",
      href: "https://www.npmjs.com/package/feature101",
      external: true,
    },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border/50">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-5 md:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 transition-opacity hover:opacity-80"
            >
              <GitPullRequestCreateArrow className="h-5 w-5 text-brand" />
              <span className="font-semibold tracking-tight">feature101</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Production-ready, full-stack primitives for Next.js. Copy. Paste.
              Ship.
            </p>
            {/* <a */}
            {/*   href="https://github.com/feature101" */}
            {/*   target="_blank" */}
            {/*   rel="noopener noreferrer" */}
            {/*   className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground" */}
            {/* > */}
            {/*   <Github className="h-4 w-4" /> */}
            {/*   <span>Star on GitHub</span> */}
            {/* </a> */}
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold tracking-tight">Product</h4>
            <ul className="mt-3 space-y-2.5">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold tracking-tight">Resources</h4>
            <ul className="mt-3 space-y-2.5">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold tracking-tight">Support</h4>
            <ul className="mt-3 space-y-2.5">
              <li>
                <a
                  href="mailto:support@feature101.xyz"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground break-all sm:break-normal"
                >
                  support@feature101.xyz
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-6 sm:flex-row">
          <p className="text-sm text-muted-foreground/60">
            Built for developers who ship fast.
          </p>
          <p className="text-center text-sm text-muted-foreground/60 sm:text-right">
            Next.js &middot; Prisma &middot; PostgreSQL &middot; Zustand
            &middot; TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
