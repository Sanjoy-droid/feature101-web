"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function FollowButton() {
  const [isLoading, setIsLoading] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(564);

  const handleClick = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 400));
    toggleFollow();
    setIsLoading(false);
  };

  const toggleFollow = () => {
    setFollowerCount((prev) => (isFollowing ? prev - 1 : prev + 1));
    setIsFollowing((prev) => !prev);
  };

  return (
    <div className="inline-flex items-center gap-3">
      <button
        onClick={handleClick}
        disabled={isLoading}
        className={cn(
          "flex h-10 min-w-[100px] items-center justify-center rounded-lg px-5 py-2 text-sm font-medium transition-colors disabled:opacity-50",
          isFollowing
            ? "border border-border bg-secondary text-secondary-foreground hover:bg-muted"
            : "bg-brand text-brand-foreground hover:bg-brand/90"
        )}
        aria-label={isFollowing ? "Unfollow" : "Follow"}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : isFollowing ? (
          "Following"
        ) : (
          "Follow"
        )}
      </button>
      <span className="text-sm text-muted-foreground" aria-live="polite">
        {followerCount} {followerCount === 1 ? "follower" : "followers"}
      </span>
    </div>
  );
}