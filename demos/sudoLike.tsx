"use client";

import { useState } from "react";

import { Heart } from "lucide-react";

const LikeButton = () => {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(42);
  const [showCount, setShowCount] = useState(true);
  const toggleLike = () => {
    setIsLiked((prev) => !prev);
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1));
  };

  return (
    <button
      onClick={toggleLike}
      className={`flex items-center gap-2 transition-all cursor-pointer `}
      aria-label={isLiked ? "Unlike" : "Like"}
    >
      <Heart
        className={`w-5 h-5 transition-all ${
          isLiked
            ? "fill-red-500 text-red-500"
            : "text-gray-400 hover:text-red-500"
        }`}
      />
      {showCount && (
        <span
          className={`text-sm font-medium tabular-nums ${
            isLiked ? "text-red-500" : "text-gray-600"
          }`}
        >
          {likeCount}
        </span>
      )}
    </button>
  );
};

export default LikeButton;
