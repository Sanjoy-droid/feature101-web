"use client";
import { memo, useState } from "react";
import { Button } from "@/components/ui/button";

function FollowBtn({
  isFollowing,
  isLoading,
  onClick,
}: {
  isFollowing: boolean;
  isLoading: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      aria-label={isFollowing ? "Unfollow" : "Follow"}
      className={[
        "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors",
        "h-9 px-4 py-2 disabled:pointer-events-none disabled:opacity-50",
        isFollowing
          ? "border border-input bg-background hover:bg-accent hover:text-accent-foreground"
          : "bg-foreground text-background hover:bg-foreground/90",
      ].join(" ")}
    >
      {isFollowing ? "Following" : "Follow"}
    </button>
  );
}
const FollowButton = memo(
  ({
    initialIsFollowing = false,
    initialFollowerCount = 99,
    showCount = true,
    className = "",
  }: {
    initialIsFollowing?: boolean;
    initialFollowerCount?: number;
    showCount?: boolean;
    className?: string;
  }) => {
    const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
    const [followerCount, setFollowerCount] = useState(initialFollowerCount);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleClick = async () => {
      setIsLoading(true);
      await new Promise((r) => setTimeout(r, 50));
      const next = !isFollowing;
      setIsFollowing(next);
      setFollowerCount(next ? followerCount + 1 : followerCount - 1);
      setIsLoading(false);
    };
    return (
      <div className={`inline-flex items-center gap-2 ${className}`}>
        <FollowBtn
          isFollowing={isFollowing}
          isLoading={isLoading}
          onClick={handleClick}
        />
        {showCount && (
          <span className="text-sm text-muted-foreground">
            {followerCount} {followerCount === 1 ? "follower" : "followers"}
          </span>
        )}
        {error && <span className="text-xs text-destructive">{error}</span>}
      </div>
    );
  },
);

FollowButton.displayName = "FollowButton";
export default FollowButton;
