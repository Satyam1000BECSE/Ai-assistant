// server/controllers/stats.controller.js

import VoiceQuery from "../models/VoiceQuery.js";
import mongoose from "mongoose";

export const getDashboardStats = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const [stats] = await VoiceQuery.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: null,
          totalQueries: { $sum: 1 },
          ttsCount: { $sum: { $cond: ["$ttsPlayed", 1, 0] } },
          avgLatency: { $avg: "$latency" }
        }
      }
    ]);

    res.json(stats || {
      totalQueries: 0,
      ttsCount: 0,
      avgLatency: 0
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Stats error" });
  }
};

export const getUserStats = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.userId)) {
    return res.status(400).json({ message: "Invalid userId" });
  }

  const userId = new mongoose.Types.ObjectId(req.params.userId);

  const totalQueries = await VoiceQuery.countDocuments({ userId });
  const ttsCount = await VoiceQuery.countDocuments({ userId, ttsPlayed: true });

  const avgLatency = await VoiceQuery.aggregate([
    { $match: { userId } },
    { $group: { _id: null, avg: { $avg: "$latency" } } }
  ]);

  res.json({
    totalQueries,
    ttsCount,
    avgLatency: avgLatency[0]?.avg || 0
  });
};


export const getChatStats = async (req, res) => {
  const { chatId } = req.params;

  const stats = await VoiceQuery.aggregate([
    { $match: { chatId: new mongoose.Types.ObjectId(chatId) } },
    {
      $group: {
        _id: null,
        queries: { $sum: 1 },
        avgLatency: { $avg: "$latency" }
      }
    }
  ]);

  res.json(stats[0] || {});
};


// 📊 Weekly usage for charts
export const getWeeklyUsage = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const data = await VoiceQuery.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: { $dayOfWeek: "$createdAt" },
          queries: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    const map = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    res.json(
      data.map(d => ({
        day: map[d._id - 1],
        queries: d.queries
      }))
    );
  } catch {
    res.status(500).json({ message: "Weekly stats error" });
  }
};

export const getUserDailyStats = async (req, res) => {
  const userId = new mongoose.Types.ObjectId(req.params.userId);

  const data = await VoiceQuery.aggregate([
    { $match: { userId } },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        queries: { $sum: 1 },
        avgLatency: { $avg: "$latency" }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  res.json(data);
};

export const getPowerBIData = async (req, res) => {
  const data = await VoiceQuery.aggregate([
    {
      $project: {
        date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        latency: 1,
        ttsPlayed: 1
      }
    }
  ]);

  res.json(data);
};

