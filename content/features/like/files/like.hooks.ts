"use client";

import { useEffect, useCallback } from "react";
import axios from "axios";
import { useLikeStore, getKey } from "./like.store";
import { toggleLike } from "./like.actions";
import { LikeStats } from "./like.types";

interface UseLikeOptions {
  userId?: string;
  targetType: string;
  targetId: string;
}

export function useLike({ userId, targetType, targetId }: UseLikeOptions) {
  const key = getKey(targetType, targetId);
  const stats = useLikeStore((state) => state.likes[key]);
  const setLikeStats = useLikeStore((state) => state.setLikeStats);
  const toggleOptimistic = useLikeStore((state) => state.toggleOptimistic);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get<LikeStats>(
          `/api/likes?targetType=${targetType}&targetId=${targetId}${
            userId ? `&userId=${userId}` : ""
          }`
        );
        setLikeStats(key, response.data);
      } catch (error) {
        console.error("Failed to fetch like stats:", error);
      }
    };

    fetchStats();
  }, [targetType, targetId, userId, key, setLikeStats]);

  const toggle = useCallback(async () => {
    if (!userId) return;

    // Optimistic update
    toggleOptimistic(key);

    try {
      const result = await toggleLike({ userId, targetType, targetId });

      if (!result.success) {
        // Revert on failure
        toggleOptimistic(key);
      }
    } catch (error) {
      // Revert on error
      toggleOptimistic(key);
      console.error("Failed to toggle like:", error);
    }
  }, [userId, targetType, targetId, key, toggleOptimistic]);

  return {
    count: stats?.count ?? 0,
    isLiked: stats?.isLiked ?? false,
    toggle,
    isLoading: !stats,
  };
}
