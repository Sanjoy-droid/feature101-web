import Link from "next/link";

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
      <div className="py-12 md:py-16 px-4 md:px-8">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-5 md:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-2">
            <Link href="/" className="inline-flex items-center">
              <span className="text-sm font-semibold tracking-tight">
                feature
                <span className="font-mono text-brand opacity-100 brightness-125">
                  101
                </span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Production-ready, full-stack primitives for Next.js. Copy. Paste.
              Ship.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold tracking-tight">Product</h3>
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
            <h3 className="text-sm font-semibold tracking-tight">Resources</h3>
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

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold tracking-tight">
              Get in Touch
            </h3>
            <ul className="mt-3 space-y-2.5">
              <li>
                <a
                  href="mailto:contact@feature101.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Email us at contact@feature101.dev"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground break-all sm:break-normal"
                >
                  contact@feature101.dev
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-6 sm:flex-row">
          <p className="text-sm text-muted-foreground/85">
            &copy; {new Date().getFullYear()} feature101. Built for developers
            who ship fast. <span className="mx-1">·</span>
            <Link
              href="/privacy"
              className="transition-colors hover:text-foreground"
            >
              Privacy
            </Link>
            <span className="mx-1">·</span>
            <Link
              href="/terms"
              className="transition-colors hover:text-foreground"
            >
              Terms
            </Link>
          </p>
          <p className="text-center text-sm text-muted-foreground/85 sm:text-right">
            Next.js &middot; Prisma &middot; PostgreSQL &middot; Zustand
            &middot; TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
