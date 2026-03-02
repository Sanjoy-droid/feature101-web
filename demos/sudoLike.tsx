"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface SudoLikeProps {
  initialLikeCount?: number;
  initialIsLiked?: boolean;
  showCount?: boolean;
  className?: string;
}

export default function SudoLike({
  initialLikeCount = 42,
  initialIsLiked = false,
  showCount = true,
  className,
}: SudoLikeProps) {
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [isLoading, setIsLoading] = useState(false);

  const toggleLike = async () => {
    setIsLoading(true);

    const newIsLiked = !isLiked;
    setIsLiked(newIsLiked);
    setLikeCount((prev) => (newIsLiked ? prev + 1 : prev - 1));

    await new Promise((resolve) => setTimeout(resolve, 300));

    setIsLoading(false);
  };

  return (
    <button
      onClick={toggleLike}
      disabled={isLoading}
      className={cn(
        "flex items-center gap-2 rounded-lg px-3 py-2 transition-colors hover:bg-muted",
        className
      )}
      aria-label={isLiked ? "Unlike" : "Like"}
    >
      <Heart
        className={cn(
          "h-5 w-5 transition-transform",
          isLiked
            ? "scale-110 fill-red-500 text-red-500"
            : "text-muted-foreground hover:text-red-500"
        )}
      />
      {showCount && (
        <span
          className={cn(
            "text-sm font-medium",
            isLiked ? "text-red-500" : "text-muted-foreground"
          )}
        >
          {likeCount}
        </span>
      )}
    </button>
  );
}