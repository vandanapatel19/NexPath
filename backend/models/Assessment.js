import mongoose from "mongoose";

const questionResultSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
    userAnswer: { type: String },
    isCorrect: { type: Boolean, required: true },
    explanation: { type: String },
  },
  { _id: false }
);

const assessmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    quizScore: {
      type: Number,
      required: true,
    },
    questions: {
      type: [questionResultSchema],
      default: [],
    },
    category: {
      type: String,
      default: "Technical",
    },
    improvementTip: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Assessment", assessmentSchema);
