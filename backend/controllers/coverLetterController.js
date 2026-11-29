import CoverLetter from "../models/CoverLetter.js";
import User from "../models/User.js";
import { generateAICoverLetter } from "../services/geminiService.js";

// @desc    Generate a new AI cover letter
// @route   POST /api/cover-letter/generate
// @access  Private
export const generateCoverLetter = async (req, res, next) => {
  try {
    const { companyName, jobTitle, jobDescription } = req.body;
    const user = await User.findById(req.user._id);

    if (!companyName || !jobTitle || !jobDescription) {
      return res.status(400).json({ message: "Please provide company name, job title, and job description" });
    }

    const content = await generateAICoverLetter({
      companyName,
      jobTitle,
      jobDescription,
      user,
    });

    const coverLetter = await CoverLetter.create({
      userId: user._id,
      content,
      jobDescription,
      companyName,
      jobTitle,
      status: "completed",
    });

    res.status(201).json(coverLetter);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all cover letters for user
// @route   GET /api/cover-letter
// @access  Private
export const getCoverLetters = async (req, res, next) => {
  try {
    const coverLetters = await CoverLetter.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(coverLetters);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single cover letter by ID
// @route   GET /api/cover-letter/:id
// @access  Private
export const getCoverLetter = async (req, res, next) => {
  try {
    const coverLetter = await CoverLetter.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!coverLetter) {
      return res.status(404).json({ message: "Cover letter not found" });
    }

    res.json(coverLetter);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete cover letter by ID
// @route   DELETE /api/cover-letter/:id
// @access  Private
export const deleteCoverLetter = async (req, res, next) => {
  try {
    const coverLetter = await CoverLetter.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!coverLetter) {
      return res.status(404).json({ message: "Cover letter not found" });
    }

    res.json({ message: "Cover letter removed successfully", id: req.params.id });
  } catch (error) {
    next(error);
  }
};
