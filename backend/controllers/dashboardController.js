import IndustryInsight from "../models/IndustryInsight.js";
import User from "../models/User.js";
import { generateAIInsights } from "../services/geminiService.js";


// @desc    Get industry insights for current user's industry
// @route   GET /api/dashboard/insights
// @access  Private
export const getIndustryInsights = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.industry) {
      return res.status(400).json({ message: "User has not set an industry yet. Please complete onboarding." });
    }

    let insight = await IndustryInsight.findOne({ industry: user.industry });

    if (
      !insight ||
      !insight.aiGenerated ||
      !insight.nextUpdate ||
      insight.nextUpdate <= new Date()
    ) {
      const generated = await generateAIInsights(user.industry);
      const refreshedInsight = {
        industry: user.industry,
        ...generated,
        aiGenerated: true,
        nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      };

      if (insight) {
        insight.set(refreshedInsight);
        await insight.save();
      } else {
        insight = await IndustryInsight.create(refreshedInsight);
      }
    }

    res.json(insight);
  } catch (error) {
    next(error);
  }
};
