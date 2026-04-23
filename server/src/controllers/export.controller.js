import VoiceQuery from "../models/VoiceQuery.js";

export const exportCSV = async (req, res) => {
  const data = await VoiceQuery.find().lean();

  const csv = [
    "userId,chatId,latency,ttsPlayed,createdAt",
    ...data.map(d =>
      `${d.userId},${d.chatId},${d.latency},${d.ttsPlayed},${d.createdAt}`
    )
  ].join("\n");

  res.header("Content-Type", "text/csv");
  res.attachment("voice-data.csv");
  res.send(csv);
};