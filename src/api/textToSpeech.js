// const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// export const textToSpeech = async (text) => {
//   try {
//     if (!text || text.trim().length === 0) {
//       throw new Error("No text provided for TTS");
//     }

//     const res = await fetch(
//       `https://texttospeech.googleapis.com/v1/text:synthesize?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           input: { text },
//           voice: { languageCode: "en-US", name: "en-US-Standard-B" },
//           audioConfig: { audioEncoding: "MP3" }
//         })
//       }
//     );

//     const data = await res.json();
//     console.log("TTS API response:", data);

//     if (data.error) {
//       throw new Error(data.error.message || "TTS API error");
//     }

//     if (!data.audioContent || data.audioContent.length === 0) {
//       throw new Error("No audio returned from TTS");
//     }

//     return `data:audio/mp3;base64,${data.audioContent}`;
//   } catch (err) {
//     console.error("TTS request failed:", err);
//     throw err;
//   }
// };
