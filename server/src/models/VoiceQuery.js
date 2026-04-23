// models/VoiceQuery.js
import mongoose from "mongoose";


const voiceQuerySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  chatId: { type: mongoose.Schema.Types.ObjectId, ref: "ChatSession" },

  queryText: String,
  aiResponse: String,

  latency: Number,
  ttsPlayed: Boolean
}, { timestamps: true });

export default mongoose.model("VoiceQuery", voiceQuerySchema);