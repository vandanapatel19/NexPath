import mongoose from "mongoose";

const salaryRangeSchema = new mongoose.Schema(
  {
    role: { type: String, required: true },
    min: { type: Number, required: true },
    max: { type: Number, required: true },
    median: { type: Number, required: true },
    location: { type: String },
  },
  { _id: false }
);

const industryInsightSchema = new mongoose.Schema(
  {
    industry: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    aiGenerated: {
      type: Boolean,
      default: false,
    },
    salaryRanges: {
      type: [salaryRangeSchema],
      default: [],
    },
    growthRate: {
      type: Number,
      default: 0,
    },
    demandLevel: {
      type: String,
      enum: ["High", "Medium", "Low"],
      default: "Medium",
    },
    topSkills: {
      type: [String],
      default: [],
    },
    marketOutlook: {
      type: String,
      enum: ["Positive", "Neutral", "Negative"],
      default: "Positive",
    },
    keyTrends: {
      type: [String],
      default: [],
    },
    recommendedSkills: {
      type: [String],
      default: [],
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
    nextUpdate: {
      type: Date,
      default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("IndustryInsight", industryInsightSchema);
