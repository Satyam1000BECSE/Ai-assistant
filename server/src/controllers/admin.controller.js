import User from "../models/User.js";
import VoiceQuery from "../models/VoiceQuery.js";
import mongoose from "mongoose";

/* ================= DAILY TRAFFIC ================= */

const getDateRange = (days) => {
  const from = new Date();
  from.setDate(from.getDate() - days);
  return from;
};


export const getDailyTraffic = async (req, res) => {
  const days = Number(req.query.days || 7);
  const fromDate = getDateRange(days);

  const data = await VoiceQuery.aggregate([
    { $match: { createdAt: { $gte: fromDate } } },
    {
      $group: {
        _id: {
          $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
        },
        queries: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  res.json(data.map(d => ({ date: d._id, queries: d.queries })));
};

// export const getDailyTraffic = async (req, res) => {
//   const data = await VoiceQuery.aggregate([
//     {
//       $group: {
//         _id: {
//           $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
//         },
//         queries: { $sum: 1 }
//       }
//     },
//     { $sort: { _id: 1 } }
//   ]);

//   res.json(data.map(d => ({ date: d._id, queries: d.queries })));
// };

/* ================= ACTIVE USERS PER DAY ================= */
export const getActiveUsers = async (req, res) => {
  const data = await VoiceQuery.aggregate([
    {
      $group: {
        _id: {
          date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          userId: "$userId"
        }
      }
    },
    {
      $group: {
        _id: "$_id.date",
        users: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  res.json(data.map(d => ({ date: d._id, users: d.users })));
};

/* ================= LOGIN vs REGISTER ================= */
export const getAuthStats = async (req, res) => {
  const users = await User.countDocuments();
  const logins = await VoiceQuery.distinct("userId");

  res.json([
    { name: "Logins", value: logins.length },
    { name: "Registrations", value: users }
  ]);
};

/* ================= AI USAGE ================= */
export const getAiUsage = async (req, res) => {
  const data = await VoiceQuery.aggregate([
    {
      $group: {
        _id: "$ttsPlayed",
        count: { $sum: 1 }
      }
    }
  ]);

  res.json([
    { name: "TTS Played", value: data.find(d => d._id === true)?.count || 0 },
    { name: "No TTS", value: data.find(d => d._id === false)?.count || 0 }
  ]);
};

/* ================= LATENCY ================= */
export const getLatencyStats = async (req, res) => {
  const data = await VoiceQuery.aggregate([
    {
      $group: {
        _id: {
          $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
        },
        latency: { $avg: "$latency" }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  res.json(data.map(d => ({ date: d._id, latency: +d.latency.toFixed(2) })));
};


export const getAdminStats = async (req, res) => {
  const users = await User.countDocuments();
  const queries = await VoiceQuery.countDocuments();
  res.json({ users, queries });
};

export const getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

export const toggleBanUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  user.banned = !user.banned;
  await user.save();
  res.json({ success: true, banned: user.banned });
};

export const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  await VoiceQuery.deleteMany({ userId: req.params.id });
  res.json({ success: true });
};


export const getUsersByDate = async (req, res) => {
  const { date } = req.params;

  const users = await VoiceQuery.aggregate([
    {
      $match: {
        createdAt: {
          $gte: new Date(date),
          $lt: new Date(new Date(date).setDate(new Date(date).getDate() + 1))
        }
      }
    },
    {
      $group: {
        _id: "$userId"
      }
    }
  ]);

  res.json(users.map(u => u._id));
};

