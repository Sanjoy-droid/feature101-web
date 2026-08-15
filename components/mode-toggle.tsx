// components/mode-toggle.tsx
"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount-detection for hydration-safe theme rendering; documented next-themes pattern.
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  console.log("RENDER", { mounted, resolvedTheme, isDark }); // ADD THIS

  return (
    <Switch
      checked={isDark}
      onCheckedChange={(checked) => {
        console.log("CLICK FIRED", { checked }); // ADD THIS
        setTheme(checked ? "dark" : "light");
      }}
      aria-label="Toggle theme"
      className="hover:brightness-110"
    >
      <Sun
        className={cn(
          "absolute h-3 w-3 text-muted-foreground transition-all duration-300",
          isDark
            ? "scale-0 -rotate-90 opacity-0"
            : "scale-100 rotate-0 opacity-100",
        )}
      />
      <Moon
        className={cn(
          "absolute h-3 w-3 text-muted-foreground transition-all duration-300",
          isDark
            ? "scale-100 rotate-0 opacity-100"
            : "scale-0 rotate-90 opacity-0",
        )}
      />
    </Switch>
  );
}
