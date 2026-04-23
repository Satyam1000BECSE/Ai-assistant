// routes/stats.routes.js
import express from "express";
import { getDashboardStats, getPowerBIData, getUserStats, getWeeklyUsage } from "../controllers/stats.controller.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { getUserDailyStats } from "../controllers/stats.controller.js";


const router = express.Router();


router.get("/powerbi", authMiddleware, getPowerBIData);

router.get("/dashboard", authMiddleware, getDashboardStats);

router.get("/user/:userId", authMiddleware, getUserStats);
router.get("/weekly", authMiddleware, getWeeklyUsage);
router.get("/user-daily/:userId", authMiddleware, getUserDailyStats);

export default router;