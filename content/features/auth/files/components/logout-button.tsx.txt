"use client";

import { useAuth } from "../auth.hooks";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoutButtonProps {
  variant?: React.ComponentProps<typeof Button>["variant"];
  className?: string;
}

export function LogoutButton({
  variant = "outline",
  className,
}: LogoutButtonProps) {
  const { signOut, isLoading, error } = useAuth();

  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <Button
        variant={variant}
        onClick={signOut}
        disabled={isLoading}
        aria-label="Sign out"
      >
        <LogOut className="h-4 w-4" />
        {isLoading ? "Signing out..." : "Sign out"}
      </Button>

      {error && <span className="text-xs text-destructive">{error}</span>}
    </div>
  );
}
