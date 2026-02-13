"use client";

import { useState } from "react";
import { Heart } from "lucide-react";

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
  className = "",
}: SudoLikeProps) {
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [isLoading, setIsLoading] = useState(false);

  const toggleLike = async () => {
    setIsLoading(true);

    // Optimistic update
    const newIsLiked = !isLiked;
    setIsLiked(newIsLiked);
    setLikeCount((prev) => (newIsLiked ? prev + 1 : prev - 1));

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 300));

    setIsLoading(false);
  };

  return (
    <button
      onClick={toggleLike}
      disabled={isLoading}
      className={`flex items-center gap-2 transition-all ${className}`}
      aria-label={isLiked ? "Unlike" : "Like"}
    >
      <Heart
        className={`h-5 w-5 transition-all ${
          isLiked
            ? "fill-red-500 text-red-500"
            : "text-gray-400 hover:text-red-500"
        }`}
      />
      {showCount && (
        <span
          className={`text-sm font-medium ${
            isLiked ? "text-red-500" : "text-gray-600"
          }`}
        >
          {likeCount}
        </span>
      )}
    </button>
  );
}
