"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { FileText, Moon, Search, Sun, Monitor } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { featureRegistry } from "@/lib/registry";

const docsPages = [
  { title: "Introduction", href: "/docs/getting-started" },
  { title: "Installation", href: "/docs/installation" },
];

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const customHandler = () => setOpen(true);
    document.addEventListener("keydown", handler);
    document.addEventListener("open-command-menu", customHandler);
    return () => {
      document.removeEventListener("keydown", handler);
      document.removeEventListener("open-command-menu", customHandler);
    };
  }, []);

  const runCommand = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router],
  );

  const features = featureRegistry
    .filter((f) => f.category !== "core")
    .sort((a, b) => a.name.localeCompare(b.name));

  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("reduce-motion")
      : false,
  );

  const toggleReducedMotion = () => {
    const next = !reducedMotion;
    setReducedMotion(next);
    document.documentElement.classList.toggle("reduce-motion", next);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search pages and features..." />
      <CommandList>
        <CommandEmpty>
          <div className="flex flex-col items-center gap-2 py-4">
            <Search className="h-5 w-5 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">No results found.</p>
          </div>
        </CommandEmpty>
        <CommandGroup heading="Commands">
          <CommandItem
            onSelect={() => {
              setOpen(false);
              setTheme(resolvedTheme === "dark" ? "light" : "dark");
            }}
          >
            {resolvedTheme === "dark" ? (
              <Sun className="mr-2 h-4 w-4" />
            ) : (
              <Moon className="mr-2 h-4 w-4" />
            )}
            <span>Toggle theme</span>
            <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center rounded border border-border/60 bg-muted/50 px-1.5 font-mono text-xs font-medium text-muted-foreground/70">
              d
            </kbd>
          </CommandItem>
          <CommandItem onSelect={toggleReducedMotion}>
            <Monitor className="mr-2 h-4 w-4" />
            <span>{reducedMotion ? "Enable motion" : "Reduce motion"}</span>
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Docs">
          {docsPages.map((page) => (
            <CommandItem key={page.href} onSelect={() => runCommand(page.href)}>
              <FileText className="mr-2 h-4 w-4" />
              <span>{page.title}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Features">
          {features.map((feature) => (
            <CommandItem
              key={feature.slug}
              onSelect={() => runCommand(`/docs/features/${feature.slug}`)}
            >
              <FileText className="mr-2 h-4 w-4" />
              <span>{feature.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
