import mongoose, { Schema, Document } from "mongoose";
import { Like } from "./like.types";

export interface LikeDocument extends Omit<Like, "_id">, Document {}

const LikeSchema = new Schema<LikeDocument>(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    targetType: {
      type: String,
      required: true,
      index: true,
    },
    targetId: {
      type: String,
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient queries
LikeSchema.index({ targetType: 1, targetId: 1 });
LikeSchema.index({ userId: 1, targetType: 1, targetId: 1 }, { unique: true });

export const LikeModel =
  mongoose.models.Like || mongoose.model<LikeDocument>("Like", LikeSchema);
