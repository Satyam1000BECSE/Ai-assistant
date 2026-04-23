import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";
import {
  getAdminStats,
  getAllUsers,
  toggleBanUser,
  deleteUser
} from "../controllers/admin.controller.js";
import {
  getDailyTraffic,
  getActiveUsers,
  getAuthStats,
  getAiUsage,
  getLatencyStats
} from "../controllers/admin.controller.js";

const router = express.Router();

router.get("/stats", authMiddleware, adminMiddleware, getAdminStats);
router.get("/users", authMiddleware, adminMiddleware, getAllUsers);
router.patch("/ban/:id", authMiddleware, adminMiddleware, toggleBanUser);
router.delete("/user/:id", authMiddleware, adminMiddleware, deleteUser);
router.get("/traffic", authMiddleware, adminMiddleware, getDailyTraffic);
router.get("/active-users", authMiddleware, adminMiddleware, getActiveUsers);
router.get("/auth-stats", authMiddleware, adminMiddleware, getAuthStats);
router.get("/ai-usage", authMiddleware, adminMiddleware, getAiUsage);
router.get("/latency", authMiddleware, adminMiddleware, getLatencyStats);

export default router;




