import Assessment from "../models/Assessment.js";
import User from "../models/User.js";
import { generateQuizQuestions, generateImprovementTip } from "../services/geminiService.js";

// @desc    Generate 10 MCQ quiz questions for user's industry
// @route   POST /api/interview/quiz
// @access  Private
export const generateQuiz = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.industry) {
      return res.status(400).json({ message: "Please complete onboarding before starting interview prep." });
    }

    const questions = await generateQuizQuestions(user.industry, user.skills);
    return res.json(questions);
  } catch (error) {
    next(error);
  }
};

// @desc    Save quiz results and generate AI improvement tip
// @route   POST /api/interview/assessment
// @access  Private
export const saveQuizResult = async (req, res, next) => {
  try {
    const { questions, answers, score } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const questionResults = questions.map((q, index) => ({
      question: q.question,
      answer: q.correctAnswer,
      userAnswer: answers[index],
      isCorrect: q.correctAnswer === answers[index],
      explanation: q.explanation,
    }));

    const wrongAnswers = questionResults.filter((q) => !q.isCorrect);
    let improvementTip = null;

    if (wrongAnswers.length > 0) {
      const wrongQuestionsText = wrongAnswers
        .map(
          (q) =>
            `Question: "${q.question}"\nCorrect Answer: "${q.answer}"\nUser Answer: "${q.userAnswer}"`
        )
        .join("\n\n");

      improvementTip = await generateImprovementTip(
        wrongQuestionsText,
        user.industry || "Technology"
      );
    } else {
      improvementTip = "Outstanding performance! You demonstrated mastery across all questions. Keep refining your advanced problem-solving skills.";
    }

    const assessment = await Assessment.create({
      userId: user._id,
      quizScore: score,
      questions: questionResults,
      category: "Technical",
      improvementTip,
    });

    res.status(201).json(assessment);
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's past assessments
// @route   GET /api/interview/assessments
// @access  Private
export const getAssessments = async (req, res, next) => {
  try {
    const assessments = await Assessment.find({ userId: req.user._id }).sort({
      createdAt: 1,
    });
    res.json(assessments);
  } catch (error) {
    next(error);
  }
};
