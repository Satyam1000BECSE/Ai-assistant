// api/voiceApi.js
const API = import.meta.env.VITE_API_URL;

export const saveVoiceQuery = async (payload) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API}/api/voice/save`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Failed to save voice query");
  return res.json();
};