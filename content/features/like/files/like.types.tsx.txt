export interface Like {
  _id: string;
  userId: string;
  targetType: string;
  targetId: string;
  createdAt: Date;
}

export interface LikeStats {
  count: number;
  isLiked: boolean;
}

export interface ToggleLikeParams {
  userId: string;
  targetType: string;
  targetId: string;
}
