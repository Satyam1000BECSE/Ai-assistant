// export const whisperSTT = async (wavBlob) => {
//   const formData = new FormData();
//   formData.append("file", wavBlob);
//   formData.append("model", "whisper-1");

//   const res = await fetch("https://api.openai.com/v1/audio/transcriptions", {
//     method: "POST",
//     headers: {
//       Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`
//     },
//     body: formData
//   });

//   const data = await res.json();
//   return data.text;
// };
