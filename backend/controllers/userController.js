import User from "../models/User.js";
import IndustryInsight from "../models/IndustryInsight.js";
import { generateAIInsights } from "../services/geminiService.js";


// @desc    Update user profile & generate initial industry insights if needed
// @route   PUT /api/users/profile
// @access  Private
export const updateUserProfile = async (req, res, next) => {
  try {
    const { industry, experience, bio, skills } = req.body;
    const userId = req.user._id;

    // Check if industry insight already exists
    let industryInsight = await IndustryInsight.findOne({ industry });

    if (
      industry &&
      (
        !industryInsight ||
        !industryInsight.aiGenerated ||
        !industryInsight.nextUpdate ||
        industryInsight.nextUpdate <= new Date()
      )
    ) {
      const insights = await generateAIInsights(industry);
      const refreshedInsight = {
        industry,
        ...insights,
        aiGenerated: true,
        nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      };

      if (industryInsight) {
        industryInsight.set(refreshedInsight);
        await industryInsight.save();
      } else {
        industryInsight = await IndustryInsight.create(refreshedInsight);
      }
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        industry,
        experience,
        bio,
        skills,
      },
      { new: true }
    ).select("-password");

    res.json({
      success: true,
      user: updatedUser,
      industryInsight,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user onboarding status
// @route   GET /api/users/onboarding-status
// @access  Private
export const getUserOnboardingStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select("industry");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      isOnboarded: !!user.industry,
    });
  } catch (error) {
    next(error);
  }
};
