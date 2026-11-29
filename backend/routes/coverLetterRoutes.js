import express from "express";
import {
  generateCoverLetter,
  getCoverLetters,
  getCoverLetter,
  deleteCoverLetter,
} from "../controllers/coverLetterController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/generate", generateCoverLetter);
router.get("/", getCoverLetters);
router.get("/:id", getCoverLetter);
router.delete("/:id", deleteCoverLetter);

export default router;
