"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, LogIn, LogOut, Crown } from "lucide-react";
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

interface DocsNavItem {
  title: string;
  href: string;
}

interface FeatureNavItem {
  slug: string;
  name: string;
  isNew?: boolean;
  premium?: boolean;
}

interface MobileNavSheetProps {
  docsNav: DocsNavItem[];
  features: FeatureNavItem[];
  session: unknown;
  isPending: boolean;
  isLoggingOut: boolean;
  onLogout: () => void;
}

export function MobileNavSheet({
  docsNav,
  features,
  session,
  isPending,
  isLoggingOut,
  onLogout,
}: MobileNavSheetProps) {
  const pathname = usePathname();

  return (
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

      {/* Full-screen overlay — opens from the right, matches trigger side */}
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
          {/* Getting Started */}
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
                    <span className={cn(pathname === item.href && "ml-1")}>
                      {item.title}
                    </span>
                  </Link>
                </SheetClose>
              ))}
            </div>
          </div>

          {/* Features — flat, no category headers */}
          <div className="mb-6">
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
                        pathname === `/docs/features/${feature.slug}` && "ml-1",
                      )}
                    >
                      {feature.name}
                      {feature.premium && (
                        <Crown
                          className="ml-1.5 inline-block h-3.5 w-3.5 text-premium align-middle shrink-0"
                          fill="currentColor"
                          strokeWidth={1.5}
                        />
                      )}
                      {feature.isNew && (
                        <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-primary align-middle shrink-0" />
                      )}
                    </span>
                  </Link>
                </SheetClose>
              ))}
            </div>
          </div>

          {/* Pricing */}
          <div className="mb-6">
            <h4 className="mb-1 px-2 py-1 text-xs font-semibold uppercase tracking-wider text-foreground">
              Pricing
            </h4>
            <div className="grid grid-flow-row auto-rows-max">
              <SheetClose asChild>
                <Link
                  href="/pricing"
                  className={cn(
                    "group relative flex w-full items-center gap-2 rounded-md px-2 py-3 text-base transition-colors",
                    pathname === "/pricing"
                      ? "font-medium text-brand"
                      : "text-muted-foreground hover:text-brand",
                  )}
                >
                  {pathname === "/pricing" && (
                    <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-brand" />
                  )}
                  Pricing
                </Link>
              </SheetClose>
            </div>
          </div>
          {/* ADD THIS NEW BLOCK HERE */}
          {!isPending && Boolean(session) && (
            <div className="mb-6">
              <h4 className="mb-1 px-2 py-1 text-xs font-semibold uppercase tracking-wider text-foreground">
                Dashboard
              </h4>
              <div className="grid grid-flow-row auto-rows-max">
                <SheetClose asChild>
                  <Link
                    href="/dashboard"
                    className={cn(
                      "group relative flex w-full items-center gap-2 rounded-md px-2 py-3 text-base transition-colors",
                      pathname === "/dashboard"
                        ? "font-medium text-brand"
                        : "text-muted-foreground hover:text-brand",
                    )}
                  >
                    {pathname === "/dashboard" && (
                      <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-brand" />
                    )}
                    Dashboard
                  </Link>
                </SheetClose>
              </div>
            </div>
          )}

          {/* Account — session-aware */}
          <div>
            <h4 className="mb-1 px-2 py-1 text-xs font-semibold uppercase tracking-wider text-foreground">
              Account
            </h4>
            <div className="grid grid-flow-row auto-rows-max">
              {isPending ? null : session ? (
                <button
                  onClick={onLogout}
                  disabled={isLoggingOut}
                  className="group relative flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-3 text-left text-base text-muted-foreground transition-colors hover:text-brand disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              ) : (
                <SheetClose asChild>
                  <Link
                    href="/login"
                    className="group relative flex w-full items-center gap-2 rounded-md px-2 py-3 text-base text-muted-foreground transition-colors hover:text-brand"
                  >
                    <LogIn className="h-4 w-4" />
                    Login
                  </Link>
                </SheetClose>
              )}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
