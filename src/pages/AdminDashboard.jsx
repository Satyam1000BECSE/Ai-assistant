import {
  LineChart, Line,
  BarChart, Bar,
  PieChart, Pie, Cell,
  AreaChart, Area,
  XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer
} from "recharts";
import { ThemeContext } from "../context/ThemeContext";
import { useEffect, useState, useContext } from "react";
import {
  getDailyTraffic,
  getActiveUsers,
  getAuthStats,
  getAiUsage,
  getLatencyStats
} from "../api/adminApi";
import socket from "../socket";

/* ================= SAMPLE DATA ================= */

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];
const API = import.meta.env.VITE_API_URL + "/api";

/* ================= COMPONENT ================= */

const AdminDashboard = () => {
  const { dark } = useContext(ThemeContext);
  const [trafficData, setTrafficData] = useState([]);
  const [activeUsersData, setActiveUsersData] = useState([]);
  const [authData, setAuthData] = useState([]);
  const [aiUsageData, setAiUsageData] = useState([]);
  const [latencyData, setLatencyData] = useState([]);
  const [days, setDays] = useState(7);
  const [selectedUsers, setSelectedUsers] = useState([]);


  const fetchUsersByDate = async (date) => {
    const res = await fetch(
      `${API}/admin/users-by-date/${date}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    const data = await res.json();
    setSelectedUsers(data);
  };

  const downloadCSV = async () => {
    const res = await fetch(`${API}/export/csv`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "admin-data.csv";
    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  useEffect(() => {
    getDailyTraffic().then(setTrafficData);
    getActiveUsers().then(setActiveUsersData);
    getAuthStats().then(setAuthData);
    getAiUsage().then(setAiUsageData);
    getLatencyStats().then(setLatencyData);
    getDailyTraffic(days).then(setTrafficData);
  }, []);


  useEffect(() => {
    socket.on("stats-updated", () => {
      getDailyTraffic(days).then(setTrafficData);
      getActiveUsers(days).then(setActiveUsersData);
      getLatencyStats(days).then(setLatencyData);
      reloadAllCharts();
    });

    return () => socket.off("stats-updated");
  }, [days]);
  return (
    <div
      className={`min-h-screen p-8 space-y-12 transition-colors
      ${dark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}
    >
      {/* HEADER */}
      <div>
        <h2 className="text-3xl font-bold">Admin Analytics Dashboard</h2>
        <p className="opacity-70 text-sm mt-1">
          Platform traffic, users & AI performance overview
        </p>
      </div>


      <div className="flex gap-3">
        {[7, 30, 90].map(d => (
          <button
            key={d}
            onClick={() => setDays(d)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold
        ${days === d ? "bg-blue-600 text-white" : "bg-gray-200 dark:bg-gray-700"}
      `}
          >
            Last {d} Days
          </button>
        ))}

        <button
          onClick={downloadCSV}
          className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold"
        >
          Export CSV
        </button>
      </div>

      {/* ================= LINE CHART ================= */}
      <div className={`rounded-2xl p-6 shadow-lg ${dark ? "bg-gray-800" : "bg-white"}`}>
        <h3 className="text-lg font-semibold mb-4">Daily Traffic (Queries)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={trafficData}
            onClick={(e) => {
              if (e?.activeLabel) {
                fetchUsersByDate(e.activeLabel);
              }
            }}
          >
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
            <XAxis dataKey="date" />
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

      {/* ================= BAR + PIE ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* BAR CHART */}
        <div className={`rounded-2xl p-6 shadow-lg ${dark ? "bg-gray-800" : "bg-white"}`}>
          <h3 className="text-lg font-semibold mb-4">
            Active Users per Day
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={activeUsersData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}
        <div className={`rounded-2xl p-6 shadow-lg ${dark ? "bg-gray-800" : "bg-white"}`}>
          <h3 className="text-lg font-semibold mb-4">
            Login vs Registration
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={authData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {authData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ================= DONUT + AREA ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* DONUT */}
        <div className={`rounded-2xl p-6 shadow-lg ${dark ? "bg-gray-800" : "bg-white"}`}>
          <h3 className="text-lg font-semibold mb-4">
            AI TTS Usage
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={aiUsageData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={110}
                label
              >
                {aiUsageData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* AREA */}
        <div className={`rounded-2xl p-6 shadow-lg ${dark ? "bg-gray-800" : "bg-white"}`}>
          <h3 className="text-lg font-semibold mb-4">
            Avg AI Latency (seconds)
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={latencyData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="latency"
                stroke="#f59e0b"
                fill="#fde68a"
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {selectedUsers.length > 0 && (

          <div className="mt-6 p-4 bg-white dark:bg-gray-800 rounded-xl">
            <h4 className="font-semibold mb-2">Active Users</h4>
            {selectedUsers.map(id => (
              <p key={id}>{id}</p>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;


