// statsApi.js
const API_URL = import.meta.env.VITE_API_URL + "/api/stats";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("No auth token found");

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json"
  };
};

export const getDashboardStats = async () => {
  const res = await fetch(`${API_URL}/dashboard`, {
    headers: getAuthHeaders()
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("Stats API error:", text);
    throw new Error("Failed to fetch stats");
  }

  return res.json();
};

export const getUserStats = async (userId) => {
  const res = await fetch(`${API_URL}/user/${userId}`, {
    headers: getAuthHeaders()
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("User stats error:", text);
    throw new Error("Failed to fetch user stats");
  }

  return res.json();
};

export const getWeeklyUsage = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}/weekly`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  if (!res.ok) throw new Error("Weekly stats failed");
  return res.json();
};

export const getUserDailyStats = async (userId) => {
  const token = localStorage.getItem("token");

  const res = await fetch(
    `${API_URL}/user-daily/${userId}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return res.json();
};

