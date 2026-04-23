// server/controllers/voice.controller.js

import VoiceQuery from "../models/VoiceQuery.js";
import mongoose from "mongoose";

export const saveVoiceQuery = async (req, res) => {
  try {
    const {
      chatId,
      queryText,
      aiResponse,
      latency,
      ttsPlayed
    } = req.body;

    if (!queryText || !aiResponse) {
      return res.status(400).json({ message: "Invalid data" });
    }

    const record = await VoiceQuery.create({
      userId: new mongoose.Types.ObjectId(req.user.id),
      chatId: chatId ? new mongoose.Types.ObjectId(chatId) : null,
      queryText,
      aiResponse,
      latency,
      ttsPlayed
    });

    // 🔥 emit only to dashboard listeners
    req.io.emit("stats-updated", { userId: req.user.id });

    // 🔁 Power BI
    if (process.env.POWERBI_STREAM_URL) {
      await fetch(process.env.POWERBI_STREAM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify([{
          userId: req.user.id,
          chatId,
          latency,
          ttsPlayed,
          timestamp: new Date().toISOString()
        }])
      });
    }

    res.json({ success: true, id: record._id });

  } catch (error) {
    console.error("Save Voice Query Error:", error);
    res.status(500).json({ message: "Failed to save voice query" });
  }
};
