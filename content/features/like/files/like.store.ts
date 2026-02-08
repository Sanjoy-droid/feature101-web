import { create } from "zustand";
import { LikeStats } from "./like.types";

interface LikeState {
  likes: Record<string, LikeStats>;
  setLikeStats: (key: string, stats: LikeStats) => void;
  toggleOptimistic: (key: string) => void;
}

const getKey = (targetType: string, targetId: string) =>
  `${targetType}:${targetId}`;

export const useLikeStore = create<LikeState>((set) => ({
  likes: {},

  setLikeStats: (key, stats) =>
    set((state) => ({
      likes: { ...state.likes, [key]: stats },
    })),

  toggleOptimistic: (key) =>
    set((state) => {
      const current = state.likes[key];
      if (!current) return state;

      return {
        likes: {
          ...state.likes,
          [key]: {
            count: current.isLiked ? current.count - 1 : current.count + 1,
            isLiked: !current.isLiked,
          },
        },
      };
    }),
}));

export { getKey };
