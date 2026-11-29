import express from "express";
import {saveResume, getResume, getLatestResume, getResumes, improveWithAI, deleteResume } from "../controllers/resumeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", saveResume);
router.get("/all", getResumes);
router.get("/latest", getLatestResume);
router.get("/:id", getResume);
router.post("/improve", improveWithAI);
router.delete("/:id", deleteResume);

export default router;
