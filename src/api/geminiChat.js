// api/ geminiChat.js
export const askGemini = async (prompt) => {
  console.log("Prompt sent to gemini", prompt)
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash-lite:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `
You are a friendly AI voice assistant.

If the user greets you, greet back.
If the user asks a question, answer it clearly.
Never say "I didn't catch that".

User said: "${prompt}"
                  `,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await res.json();

    console.log("GEMINI RAW RESPONSE =>", data);

    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      return "Hello! I’m here and listening. Please ask your question again.";
    }

    return text;
  } catch (err) {
    console.error("Gemini error:", err);
    return "Something went wrong while contacting AI.";
  }
};

