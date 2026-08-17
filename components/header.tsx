"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Search, LayoutDashboard, LogIn, LogOut, Crown } from "lucide-react";
import { ModeToggle } from "./mode-toggle";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth-client";
import { groupFeaturesByCategory } from "@/lib/registry";
import { MobileNavSheet } from "./mobile-nav-sheet";

const navLinks = [
  { href: "/docs/getting-started", label: "Docs" },
  { href: "/docs/features", label: "Features" },
];

const docsNav = [
  { title: "Introduction", href: "/docs/getting-started" },
  { title: "Installation", href: "/docs/installation" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const isActive = (href: string) => {
    if (href === "/docs/features") {
      return pathname.startsWith("/docs/features");
    }
    return pathname.startsWith(href);
  };

  async function handleLogout() {
    setIsLoggingOut(true);
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  // Flattened — category grouping is dead, this is just for filtering (core excluded upstream)
  const features = Object.values(groupFeaturesByCategory()).flat();

  return (
    <header className="sticky top-0 z-[100] w-full border-b border-border/20 bg-background/60 backdrop-blur-md">
      {/* Live region for dynamic status announcements */}
      <span
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {isLoggingOut ? "Signing out…" : ""}
      </span>

      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center">
            <span className="text-lg font-semibold tracking-tight">
              feature
              <span className="font-mono text-brand opacity-100 brightness-125">
                101
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 text-sm font-medium md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-all duration-150",
                  isActive(link.href)
                    ? "text-primary font-medium"
                    : "text-muted-foreground/90 hover:bg-muted/60 hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <nav className="flex items-center gap-2">
            <Link
              href="/pricing"
              className={cn(
                "hidden items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-150 md:flex",
                isActive("/pricing")
                  ? "text-primary font-medium border border-border/60"
                  : "text-muted-foreground/90 hover:bg-muted/60 hover:text-foreground border border-transparent hover:border-border/60",
              )}
            >
              <Crown className="h-4 w-4" />
              Pricing
            </Link>
            <button
              onClick={() =>
                document.dispatchEvent(new CustomEvent("open-command-menu"))
              }
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-transparent bg-accent px-3 py-1.5 text-sm font-medium text-muted-foreground/90 transition-all duration-150 hover:border-muted-foreground/40 hover:bg-accent/80 hover:text-muted-foreground/95"
            >
              <Search className="h-4 w-4" />
              <span className="hidden md:inline">Search...</span>
              <kbd className="pointer-events-none ml-1 hidden h-5 select-none items-center gap-0.5 rounded border border-border/60 bg-muted/50 px-1.5 font-mono text-[10px] font-medium text-muted-foreground/70 md:inline-flex">
                <span className="text-xs">⌘</span>K
              </kbd>
            </button>

            <ModeToggle />

            {/* Session-aware auth entry — desktop only, mobile handled in MobileNavSheet */}
            {isPending ? null : session ? (
              <div className="hidden items-center gap-1 md:flex">
                <Link
                  href="/dashboard"
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-150",
                    isActive("/dashboard")
                      ? "text-primary font-medium border border-border/60"
                      : "text-muted-foreground/90 hover:bg-muted/60 hover:text-foreground border border-transparent hover:border-border/60",
                  )}
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground/90 transition-all duration-150 hover:bg-muted/60 hover:text-foreground disabled:opacity-50 disabled:cursor-default"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden items-center gap-1.5 rounded-lg border border-border/60 px-3 py-1.5 text-sm font-medium text-muted-foreground/90 transition-all duration-150 hover:bg-muted/60 hover:text-foreground hover:border-border md:flex"
              >
                <LogIn className="h-4 w-4" />
                Login
              </Link>
            )}
          </nav>

          <MobileNavSheet
            docsNav={docsNav}
            features={features}
            session={session}
            isPending={isPending}
            isLoggingOut={isLoggingOut}
            onLogout={handleLogout}
          />
        </div>
      </div>
    </header>
  );
}
