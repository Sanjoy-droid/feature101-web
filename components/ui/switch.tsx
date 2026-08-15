// components/ui/switch.tsx
"use client";
import * as React from "react";
import { Switch as SwitchPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

function Switch({
  className,
  size = "default",
  children,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default";
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch inline-flex shrink-0 items-center rounded-full border shadow-sm transition-colors duration-300 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
        "data-[size=default]:h-7 data-[size=default]:w-12 data-[size=sm]:h-3.5 data-[size=sm]:w-6",
        "bg-muted/40 data-[state=checked]:border-brand data-[state=unchecked]:border-border/40",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none relative flex items-center justify-center rounded-full shadow-md ring-1 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
          "data-[state=checked]:bg-brand data-[state=checked]:ring-brand/50 data-[state=unchecked]:bg-background data-[state=unchecked]:ring-border/50",
          "group-data-[size=default]/switch:size-5 group-data-[size=default]/switch:translate-x-1 group-data-[size=default]/switch:data-[state=checked]:translate-x-6",
          "group-data-[size=sm]/switch:size-3 group-data-[size=sm]/switch:translate-x-0 group-data-[size=sm]/switch:data-[state=checked]:translate-x-[calc(100%-2px)]",
        )}
      >
        {children}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  );
}

export { Switch };
