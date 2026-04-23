// pages / Dashboard.jsx
import { useContext, memo, useEffect, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";
import withLogger from "../hoc/withLogger";
import { useSelector } from "react-redux";

import { getDashboardStats, getUserStats , getWeeklyUsage } from "../api/statsApi";
import socket from "../socket"; // socket instance

import {
  Sun,
  Moon,
  Mic,
  MessageSquare,
  Volume2,
  Clock,
  User
} from "lucide-react";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

/* ================= PURE STAT CARD ================= */
const StatCard = memo(({ icon: Icon, label, value }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow
                  hover:scale-105 transition transform duration-300
                  flex items-center gap-4">
    <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900">
      <Icon className="text-blue-600 dark:text-blue-300" size={22} />
    </div>
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </div>
));

const Dashboard = () => {
  /* ================= HOOKS (ORDER FIXED) ================= */
  const { dark, toggleTheme } = useContext(ThemeContext);
  const user = useSelector((state) => state.auth.user);
  const refreshKey = useSelector((state) => state.stats.refreshKey);

  /* ================= STATES ================= */
  const [userStats, setUserStats] = useState({
    totalQueries: 0,
    ttsCount: 0,
    avgLatency: 0
  });

  const [globalStats, setGlobalStats] = useState({
    totalQueries: 0,
    ttsCount: 0,
    avgLatency: 0
  });

  /* ================= USER STATS ================= */
  useEffect(() => {
    if (!user?.id) {
      setUserStats({
        totalQueries: 0,
        ttsCount: 0,
        avgLatency: 0
      });
      return;
    }

    getUserStats(user.id)
      .then(setUserStats)
      .catch((err) => console.error("User stats error:", err));
  }, [user, refreshKey]);

  /* ================= GLOBAL STATS ================= */
  useEffect(() => {
    const fetchStats = async () => {
      const data = await getDashboardStats();
      setGlobalStats(data);
    };

    fetchStats();

    socket.on("stats-updated", fetchStats);

    return () => {
      socket.off("stats-updated", fetchStats);
    };
  }, []);

  const [weeklyData, setWeeklyData] = useState([]);

  useEffect(() => {
    getWeeklyUsage()
      .then(setWeeklyData)
      .catch(console.error);
  }, []);

  return (
    <div
      className={`min-h-screen p-8 transition-colors duration-300
      ${dark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}
    >

      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl font-bold tracking-wide">
          AI Voice Assistant Dashboard
        </h2>

        <button
          onClick={toggleTheme}
          className="flex items-center gap-2 px-4 py-2 rounded-lg
          border border-gray-300 dark:border-gray-700
          hover:scale-105 transition"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
          <span className="text-sm font-medium">
            {dark ? "Light Mode" : "Dark Mode"}
          </span>
        </button>
      </div>

      {/* ================= USER STATS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <StatCard icon={Mic} label="Your Voice Queries" value={userStats.totalQueries} />
        <StatCard icon={Volume2} label="Your TTS Played" value={userStats.ttsCount} />
        <StatCard icon={MessageSquare} label="AI Responses" value={userStats.totalQueries} />
        <StatCard
          icon={Clock}
          label="Avg Latency"
          value={`${userStats.avgLatency.toFixed(2)}s`}
        />
      </div>

      {/* ================= CHARTS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">

        {/* LINE CHART */}
        <div className={`rounded-xl p-6 shadow-lg ${dark ? "bg-gray-800" : "bg-white"}`}>
          <h3 className="text-lg font-semibold mb-4">Weekly Voice Usage</h3>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="queries"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* BAR CHART */}
        <div className={`rounded-xl p-6 shadow-lg ${dark ? "bg-gray-800" : "bg-white"}`}>
          <h3 className="text-lg font-semibold mb-4">AI Responses Generated</h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="queries" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ================= PROFILE ================= */}
      <div className={`max-w-md rounded-xl p-6 shadow-lg ${dark ? "bg-gray-800" : "bg-white"}`}>
        <h3 className="text-lg font-semibold mb-4">User Profile</h3>

        <div className="flex items-center gap-4">
          <div className="p-3 rounded-full bg-gray-200 dark:bg-gray-700">
            <User />
          </div>
          <div>
            <p className="font-medium">{user?.email || "Guest User"}</p>
            <p className="text-sm opacity-70">Session Active</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default withLogger(Dashboard);


