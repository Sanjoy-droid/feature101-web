"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { FileText, Search } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { groupFeaturesByCategory } from "@/lib/registry";

const docsPages = [
  { title: "Introduction", href: "/docs/getting-started" },
  { title: "Installation", href: "/docs/installation" },
];

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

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

  const featuresByCategory = groupFeaturesByCategory();

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search pages and features..." />
      <CommandList>
        <CommandEmpty>
          <div className="flex flex-col items-center gap-2 py-4">
            <Search className="h-5 w-5 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">
              No results found.
            </p>
          </div>
        </CommandEmpty>
        <CommandGroup heading="Docs">
          {docsPages.map((page) => (
            <CommandItem
              key={page.href}
              onSelect={() => runCommand(page.href)}
            >
              <FileText className="mr-2 h-4 w-4" />
              <span>{page.title}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        {Object.entries(featuresByCategory).map(([category, features]) => (
          <CommandGroup key={category} heading={category.charAt(0).toUpperCase() + category.slice(1)}>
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
        ))}
      </CommandList>
    </CommandDialog>
  );
}
