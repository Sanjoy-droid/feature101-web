"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { ModeToggle } from "./mode-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
  SheetDescription,
} from "@/components/ui/sheet";
import { groupFeaturesByCategory } from "@/lib/registry";
import { LogoutButton, useAuth } from "@/features/auth";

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
  const { isAuthenticated, isSessionPending } = useAuth();

  const isActive = (href: string) => {
    if (href === "/docs/features") {
      return pathname.startsWith("/docs/features");
    }
    return pathname.startsWith(href);
  };

  const features = Object.values(groupFeaturesByCategory()).flat();

  return (
    <header className="sticky top-0 z-[100] w-full border-b border-border/20 bg-background/60 backdrop-blur-md">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center">
            <span className="text-lg font-semibold tracking-tight">
              feature
              <span className="font-mono text-brand tracking-normal">101</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 text-sm font-medium md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-lg px-3 py-1.5 transition-all duration-150",
                  isActive(link.href)
                    ? "text-primary font-medium"
                    : "text-muted-foreground/90 hover:text-muted-foreground/95",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <nav className="flex items-center gap-6">
            <button
              onClick={() =>
                document.dispatchEvent(new CustomEvent("open-command-menu"))
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/40 bg-muted/40 px-3 py-1.5 text-sm font-medium text-muted-foreground/90 transition-all duration-150 hover:bg-muted/70 hover:text-muted-foreground/95"
            >
              <Search className="h-4 w-4" />
              <span className="hidden md:inline">Search...</span>
              <kbd className="pointer-events-none ml-1 hidden h-5 select-none items-center gap-0.5 rounded border border-border/60 bg-muted/50 px-1.5 font-mono text-[10px] font-medium text-muted-foreground/70 md:inline-flex">
                <span className="text-xs">⌘</span>K
              </kbd>
            </button>
            <ModeToggle />

            {!isSessionPending && (
              <div className="hidden md:flex items-center gap-2">
                {isAuthenticated ? (
                  <>
                    <Button asChild size="sm" variant="outline">
                      <Link href="/dashboard">Dashboard</Link>
                    </Button>
                    <LogoutButton variant="ghost" />
                  </>
                ) : (
                  <Button asChild size="sm">
                    <Link href="/login">Login</Link>
                  </Button>
                )}
              </div>
            )}
          </nav>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 text-muted-foreground hover:text-foreground md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-full max-w-none h-dvh p-0 gap-0 border-none flex flex-col"
            >
              <SheetHeader className="flex-row items-center justify-between border-b border-border/50 px-4 h-14 shrink-0 space-y-0">
                <SheetTitle asChild>
                  <SheetClose asChild>
                    <Link href="/" className="inline-flex items-center">
                      <span className="text-sm font-semibold tracking-tight">
                        feature
                        <span className="font-mono text-brand tracking-normal">
                          101
                        </span>
                      </span>
                    </Link>
                  </SheetClose>
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Navigation menu
                </SheetDescription>
                <SheetClose asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-5 w-5" />
                    <span className="sr-only">Close menu</span>
                  </Button>
                </SheetClose>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto px-4 py-4 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
                <div className="mb-6">
                  <h4 className="mb-1 px-2 py-1 text-xs font-semibold uppercase tracking-wider text-foreground">
                    Getting Started
                  </h4>
                  <div className="grid grid-flow-row auto-rows-max">
                    {docsNav.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          className={cn(
                            "group relative flex w-full items-center rounded-md px-2 py-3 text-base transition-colors",
                            pathname === item.href
                              ? "font-medium text-brand"
                              : "text-muted-foreground hover:text-brand",
                          )}
                        >
                          {pathname === item.href && (
                            <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-brand" />
                          )}
                          <span
                            className={cn(pathname === item.href && "ml-1")}
                          >
                            {item.title}
                          </span>
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-1 px-2 py-1 text-xs font-semibold uppercase tracking-wider text-foreground">
                    Features
                  </h4>
                  <div className="grid grid-flow-row auto-rows-max">
                    {features.map((feature) => (
                      <SheetClose asChild key={feature.slug}>
                        <Link
                          href={`/docs/features/${feature.slug}`}
                          className={cn(
                            "group relative flex w-full items-center rounded-md px-2 py-3 text-base transition-colors",
                            pathname === `/docs/features/${feature.slug}`
                              ? "font-medium text-brand"
                              : "text-muted-foreground hover:text-brand",
                          )}
                        >
                          {pathname === `/docs/features/${feature.slug}` && (
                            <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-brand" />
                          )}
                          <span
                            className={cn(
                              pathname === `/docs/features/${feature.slug}` &&
                                "ml-1",
                            )}
                          >
                            {feature.name}
                          </span>
                          {feature.isNew && (
                            <span className="ml-auto rounded-full bg-brand/10 px-1.5 py-0.5 text-[10px] font-medium leading-none text-brand">
                              New
                            </span>
                          )}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                </div>

                {!isSessionPending && (
                  <div className="mt-6 border-t border-border/50 pt-4 flex flex-col gap-2">
                    {isAuthenticated ? (
                      <>
                        <SheetClose asChild>
                          <Link
                            href="/dashboard"
                            className="flex w-full items-center justify-center rounded-md bg-primary px-3 py-3 text-base font-medium text-primary-foreground"
                          >
                            Go to Dashboard
                          </Link>
                        </SheetClose>
                        <SheetClose asChild>
                          <LogoutButton
                            variant="outline"
                            className="w-full justify-center"
                          />
                        </SheetClose>
                      </>
                    ) : (
                      <SheetClose asChild>
                        <Link
                          href="/login"
                          className="flex w-full items-center justify-center rounded-md bg-primary px-3 py-3 text-base font-medium text-primary-foreground"
                        >
                          Login
                        </Link>
                      </SheetClose>
                    )}
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
