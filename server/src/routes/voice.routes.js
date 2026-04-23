// routes/voice.routes.js
import express from "express";
import { saveVoiceQuery } from "../controllers/voice.controller.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/save",authMiddleware, saveVoiceQuery);

export default router;