import mongoose from "mongoose";

const UserProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    stats: {
      wpm: { type: String, default: "0 wpm" },
      accuracy: { type: String, default: "0%" },
      typingTime: { type: String, default: "0m 00s" },
      totalXp: { type: Number, default: 0 },
      levelName: { type: String, default: "Typing Seedling (1/5)" },
      dailyGoalMinutes: { type: Number, default: 15 },
    },
    completedLessons: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    history: {
      type: Array,
      default: [],
    },
    errorKeys: {
      type: Array,
      default: [],
    },
    lastSyncedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.models.UserProgress ||
  mongoose.model("UserProgress", UserProgressSchema);
