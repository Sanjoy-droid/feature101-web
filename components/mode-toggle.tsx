"use client";
import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [checked, setChecked] = useState(false);
  const isToggling = useRef(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount-detection for hydration-safe theme rendering
    setMounted(true);
  }, []);
  useEffect(() => {
    if (!mounted || isToggling.current) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing local checked state with externally-resolved theme
    setChecked(resolvedTheme === "dark");
  }, [mounted, resolvedTheme]);
  const isDark = checked;
  return (
    <Switch
      checked={checked}
      onCheckedChange={(next) => {
        isToggling.current = true;
        setTheme(next ? "dark" : "light");
        setTimeout(() => {
          setChecked(next);
          isToggling.current = false;
        }, 150);
      }}
      aria-label="Toggle theme"
      className="cursor-pointer transition-transform duration-200 hover:brightness-110 active:scale-95"
    >
      <Sun
        className={cn(
          "absolute h-3.5 w-3.5 text-muted-foreground transition-all duration-300",
          isDark
            ? "scale-0 -rotate-90 opacity-0"
            : "scale-100 rotate-0 opacity-100",
        )}
      />
      <Moon
        className={cn(
          "absolute h-3.5 w-3.5 text-muted-foreground transition-all duration-300",
          isDark
            ? "scale-100 rotate-0 opacity-100"
            : "scale-0 rotate-90 opacity-0",
        )}
      />
    </Switch>
  );
}
