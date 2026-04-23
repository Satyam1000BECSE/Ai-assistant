import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";
import { exportCSV } from "../controllers/export.controller.js";

const router = express.Router();

router.get("/csv", authMiddleware, adminMiddleware, exportCSV);

export default router;