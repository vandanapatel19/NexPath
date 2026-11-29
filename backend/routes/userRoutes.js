import express from "express";
import {
  updateUserProfile,
  getUserOnboardingStatus,
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.put("/profile", updateUserProfile);
router.get("/onboarding-status", getUserOnboardingStatus);

export default router;
