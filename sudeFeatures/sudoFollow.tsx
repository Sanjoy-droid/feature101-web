"use client";
import { useState } from "react";

const FollowButton = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(564);

  const handleClick = async () => {
    setIsLoading(true);

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500)); // 1 second delay

    toggleFollow();
    setIsLoading(false);
  };

  const toggleFollow = () => {
    setFollowerCount((prev) => (isFollowing ? prev - 1 : prev + 1));
    setIsFollowing((prev) => !prev);
  };

  return (
    <div className="inline-flex items-center gap-2">
      <button
        onClick={handleClick}
        disabled={isLoading}
        className={`
          px-4 py-2 rounded-lg font-medium transition-all
          min-w-[100px]
          ${
            isFollowing
              ? "bg-gray-200 text-gray-800 hover:bg-gray-300"
              : "bg-blue-500 text-white hover:bg-blue-600"
          }
          disabled:opacity-50 disabled:cursor-not-allowed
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
      <span className="text-sm text-gray-600">
        {followerCount} {followerCount === 1 ? "follower" : "followers"}
      </span>
    </div>
  );
};

export default FollowButton;
