const API = import.meta.env.VITE_API_URL + "/api/admin";

export const getAdminStats = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API}/stats`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  if (!res.ok) throw new Error("Admin stats failed");
  return res.json();
};


const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`
});

export const getDailyTraffic = async () =>
  fetch(`${API}/traffic`, { headers: authHeader() }).then(r => r.json());

export const getActiveUsers = async () =>
  fetch(`${API}/active-users`, { headers: authHeader() }).then(r => r.json());

export const getAuthStats = async () =>
  fetch(`${API}/auth-stats`, { headers: authHeader() }).then(r => r.json());

export const getAiUsage = async () =>
  fetch(`${API}/ai-usage`, { headers: authHeader() }).then(r => r.json());

export const getLatencyStats = async () =>
  fetch(`${API}/latency`, { headers: authHeader() }).then(r => r.json());