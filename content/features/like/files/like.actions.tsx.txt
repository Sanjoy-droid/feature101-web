"use server";

import { connectDB } from "@/lib/db";
import { LikeModel } from "./like.model";
import { ToggleLikeParams, LikeStats } from "./like.types";

export async function toggleLike({
  userId,
  targetType,
  targetId,
}: ToggleLikeParams): Promise<{ success: boolean; isLiked: boolean }> {
  await connectDB();

  const existingLike = await LikeModel.findOne({
    userId,
    targetType,
    targetId,
  });

  if (existingLike) {
    await LikeModel.deleteOne({ _id: existingLike._id });
    return { success: true, isLiked: false };
  }

  await LikeModel.create({
    userId,
    targetType,
    targetId,
  });

  return { success: true, isLiked: true };
}

export async function getLikeStats(
  targetType: string,
  targetId: string,
  userId?: string
): Promise<LikeStats> {
  await connectDB();

  const count = await LikeModel.countDocuments({ targetType, targetId });

  let isLiked = false;
  if (userId) {
    const userLike = await LikeModel.findOne({
      userId,
      targetType,
      targetId,
    });
    isLiked = !!userLike;
  }

  return { count, isLiked };
}
