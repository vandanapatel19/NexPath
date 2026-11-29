import Resume from "../models/Resume.js";
import User from "../models/User.js";
import { improveResumeContent } from "../services/geminiService.js";


// @desc    Save a resume
// @route   POST /api/resume
// @access  Private
export const saveResume = async (req, res, next) => {
  try {
    const { content } = req.body;
    const userId = req.user._id;

    if (!content) {
      return res.status(400).json({ message: "Content is required" });
    }

    const resume = await Resume.create({ content, userId });

    res.status(201).json(resume);
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's resume
// @route   GET /api/resume/:id
// @access  Private
export const getResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user._id,
    }).sort({
      createdAt: -1,
    });
    res.json(resume || null);
  } catch (error) {
    next(error);
  }
};

// @desc    Get the user's most recently saved resume
// @route   GET /api/resume/latest
// @access  Private
export const getLatestResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ userId: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(resume || null);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all resumes belonging to the user
// @route   GET /api/resume/all
// @access  Private
export const getResumes = async (req, res, next) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(resumes);
  } catch (error) {
    next(error);
  }
};

// @desc    Improve resume bullet/description with AI
// @route   POST /api/resume/improve
// @access  Private
export const improveWithAI = async (req, res, next) => {
  try {
    const { current, type } = req.body;
    const user = await User.findById(req.user._id);

    if (!current) {
      return res.status(400).json({ message: "Please provide content to improve" });
    }

    const improved = await improveResumeContent({
      current,
      type: type || "experience",
      industry: user?.industry,
    });

    res.json({ improvedContent: improved });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete resume by ID
// @route   DELETE /api/resume/:id
// @access  Private
export const deleteResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({ message: "resume not found" });
    }

    res.json({ message: "resume removed successfully", id: req.params.id });
  } catch (error) {
    next(error);
  }
};
