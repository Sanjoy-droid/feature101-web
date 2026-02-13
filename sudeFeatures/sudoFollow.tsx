"use client";

import { useState } from "react";

interface SudoFollowProps {
  initialFollowerCount?: number;
  initialIsFollowing?: boolean;
  showCount?: boolean;
  className?: string;
}

export default function SudoFollow({
  initialFollowerCount = 1520,
  initialIsFollowing = false,
  showCount = true,
  className = "",
}: SudoFollowProps) {
  const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
  const [followerCount, setFollowerCount] = useState(initialFollowerCount);
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    setIsLoading(true);

    // Optimistic update
    const newIsFollowing = !isFollowing;
    setIsFollowing(newIsFollowing);
    setFollowerCount((prev) => (newIsFollowing ? prev + 1 : prev - 1));

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 300));

    setIsLoading(false);
  };

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <button
        onClick={handleClick}
        disabled={isLoading}
        className={`
          px-4 py-2 rounded-lg font-medium transition-all
          min-w-[100px]
          ${
            isFollowing
              ? "bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
              : "bg-blue-500 text-white hover:bg-blue-600"
          }
        `}
        aria-label={isFollowing ? "Unfollow" : "Follow"}
      >
        {isLoading ? (
          <svg
            className="animate-spin h-5 w-5 mx-auto"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : isFollowing ? (
          "Following"
        ) : (
          "Follow"
        )}
      </button>

      {showCount && (
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {followerCount.toLocaleString()}{" "}
          {followerCount === 1 ? "follower" : "followers"}
        </span>
      )}
    </div>
  );
}
