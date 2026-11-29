import express from "express";
import {
  generateQuiz,
  saveQuizResult,
  getAssessments,
} from "../controllers/interviewController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/quiz", generateQuiz);
router.post("/assessment", saveQuizResult);
router.get("/assessments", getAssessments);

export default router;
