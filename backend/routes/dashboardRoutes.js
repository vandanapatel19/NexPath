import express from "express";
import { getIndustryInsights } from "../controllers/dashboardController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/insights", getIndustryInsights);

export default router;
