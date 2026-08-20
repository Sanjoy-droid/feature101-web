"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface TocEntry {
  id: string;
  label: string;
  level: number;
}

export function TocSidebar() {
  const [entries, setEntries] = useState<TocEntry[]>([]);
  const [activeId, setActiveId] = useState("");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const container = document.getElementById("main-content");
    if (!container) return;

    function scan() {
      const nodes = Array.from(
        container!.querySelectorAll<HTMLElement>('[data-toc="true"]'),
      );
      setEntries(
        nodes.map((el) => ({
          id: el.id,
          label: el.dataset.tocLabel ?? el.textContent ?? "",
          level: Number(el.dataset.tocLevel ?? 2),
        })),
      );

      observerRef.current?.disconnect();
      const observer = new IntersectionObserver(
        (observed) => {
          const visible = observed.filter((e) => e.isIntersecting);
          if (visible.length > 0) {
            const topMost = visible.reduce((a, b) =>
              a.boundingClientRect.top < b.boundingClientRect.top ? a : b,
            );
            setActiveId(topMost.target.id);
          }
        },
        { rootMargin: "-96px 0px -70% 0px", threshold: 0 },
      );
      nodes.forEach((n) => observer.observe(n));
      observerRef.current = observer;
    }

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(container, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      observerRef.current?.disconnect();
    };
  }, []);

  if (entries.length === 0) return null;

  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">
        On This Page
      </p>
      <ul className="space-y-1 text-sm">
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              className={cn(
                "block border-l-2 py-1 pl-3 transition-colors",
                entry.level === 3 && "pl-6",
                activeId === entry.id
                  ? "border-brand font-medium text-brand"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {entry.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
