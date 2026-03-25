"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GitPullRequestCreateArrow, Menu } from "lucide-react";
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
} from "@/components/ui/sheet";
import { groupFeaturesByCategory } from "@/lib/registry";
import { categoryLabels, Category } from "@/lib/types";
import { ScrollArea } from "@/components/ui/scroll-area";

const navLinks = [
  { href: "/docs/getting-started", label: "Docs" },
  { href: "/docs/features", label: "Features" },
];

const docsNav = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/docs/getting-started" },
      { title: "Installation", href: "/docs/installation" },
    ],
  },
];

export function Header() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/docs/features") {
      return pathname.startsWith("/docs/features");
    }
    return pathname.startsWith(href);
  };

  const featuresByCategory = groupFeaturesByCategory();

  return (
    <>
      {/* Skip to content */}
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-16 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-foreground transition-transform focus:translate-y-0"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-[100] w-full border-b border-border/20 bg-background/60 backdrop-blur-md">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex">
            {/* ✨ ENHANCEMENT: logo gets a glowing icon wrapper */}
            <Link
              href="/"
              className="mr-6 flex items-center gap-2 transition-opacity hover:opacity-80"
            >
              <span className="logo-icon-wrap flex h-7 w-7 items-center justify-center rounded-lg border border-brand/30 bg-brand/10">
                <GitPullRequestCreateArrow className="h-4 w-4 text-brand" />
              </span>
              {/* <span className="font-semibold tracking-tight">feature101</span> */}
            </Link>

            {/* ✨ ENHANCEMENT: active nav link gets an underline dot indicator */}
            <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative transition-colors",
                    isActive(link.href)
                      ? "text-brand after:absolute after:-bottom-[18px] after:left-1/2 after:h-px after:w-4 after:-translate-x-1/2 after:rounded-full after:bg-brand after:content-['']"
                      : "text-muted-foreground hover:text-brand",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-1 items-center justify-end space-x-2">
            <nav className="flex items-center gap-2">
              {/* ✨ ENHANCEMENT: subtle Get Started CTA in header */}
              <Button
                asChild
                size="sm"
                className="hidden md:inline-flex h-8 px-3 text-xs font-medium bg-brand/10 text-brand hover:bg-brand/20 border border-brand/20 shadow-none"
              >
                <Link href="/docs/getting-started">Get Started</Link>
              </Button>

              <ModeToggle />
            </nav>

            {/* Mobile hamburger */}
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
              <SheetContent side="left" className="w-72 p-0">
                <SheetHeader className="border-b border-border/50 px-4 py-3">
                  <SheetTitle>
                    <SheetClose asChild>
                      <Link href="/" className="flex items-center gap-2">
                        <span className="logo-icon-wrap flex h-7 w-7 items-center justify-center rounded-lg border border-brand/30 bg-brand/10">
                          <GitPullRequestCreateArrow className="h-4 w-4 text-brand" />
                        </span>
                        <span className="font-semibold tracking-tight">
                          feature101
                        </span>
                      </Link>
                    </SheetClose>
                  </SheetTitle>
                </SheetHeader>
                <ScrollArea className="h-[calc(100vh-57px)]">
                  <div className="px-4 py-4">
                    {/* Docs Navigation */}
                    {docsNav.map((section) => (
                      <div key={section.title} className="pb-4">
                        <h4 className="mb-1 rounded-md px-2 py-1 text-xs font-semibold uppercase tracking-wider text-foreground">
                          {section.title}
                        </h4>
                        <div className="grid grid-flow-row auto-rows-max text-sm">
                          {section.items.map((item) => (
                            <SheetClose asChild key={item.href}>
                              <Link
                                href={item.href}
                                className={cn(
                                  "group relative flex w-full items-center rounded-md px-2 py-2 transition-colors",
                                  pathname === item.href
                                    ? "font-medium text-brand"
                                    : "text-muted-foreground hover:text-brand",
                                )}
                              >
                                {pathname === item.href && (
                                  <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-brand" />
                                )}
                                <span
                                  className={cn(
                                    pathname === item.href && "ml-1",
                                  )}
                                >
                                  {item.title}
                                </span>
                              </Link>
                            </SheetClose>
                          ))}
                        </div>
                      </div>
                    ))}

                    {/* Features Navigation */}
                    <div className="pb-4">
                      <h4 className="mb-1 rounded-md px-2 py-1 text-xs font-semibold uppercase tracking-wider text-foreground">
                        Features
                      </h4>
                      {Object.entries(featuresByCategory).map(
                        ([category, features]) => (
                          <div key={category} className="mt-3">
                            <h5 className="mb-1 px-2 text-[11px] font-medium uppercase tracking-widest text-muted-foreground/70">
                              {categoryLabels[category as Category] || category}
                            </h5>
                            <div className="grid grid-flow-row auto-rows-max text-sm">
                              {features.map((feature) => (
                                <SheetClose asChild key={feature.slug}>
                                  <Link
                                    href={`/docs/features/${feature.slug}`}
                                    className={cn(
                                      "group relative flex w-full items-center rounded-md px-2 py-2 transition-colors",
                                      pathname ===
                                        `/docs/features/${feature.slug}`
                                        ? "font-medium text-brand"
                                        : "text-muted-foreground hover:text-brand",
                                    )}
                                  >
                                    {pathname ===
                                      `/docs/features/${feature.slug}` && (
                                      <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-brand" />
                                    )}
                                    <span
                                      className={cn(
                                        pathname ===
                                          `/docs/features/${feature.slug}` &&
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
                        ),
                      )}
                    </div>
                  </div>
                </ScrollArea>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
