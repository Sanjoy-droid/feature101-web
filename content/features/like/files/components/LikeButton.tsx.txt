"use client";

import { Heart } from "lucide-react";
import { useLike } from "../like.hooks";
import { cn } from "@/lib/utils";

interface LikeButtonProps {
  userId?: string;
  targetType: string;
  targetId: string;
  className?: string;
  showCount?: boolean;
}

export function LikeButton({
  userId,
  targetType,
  targetId,
  className,
  showCount = true,
}: LikeButtonProps) {
  const { count, isLiked, toggle, isLoading } = useLike({
    userId,
    targetType,
    targetId,
  });

  return (
    <button
      onClick={toggle}
      disabled={!userId || isLoading}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
        "hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50",
        isLiked && "text-red-500",
        className
      )}
    >
      <Heart
        className={cn("h-4 w-4", isLiked && "fill-current")}
      />
      {showCount && <span>{count}</span>}
    </button>
  );
}
