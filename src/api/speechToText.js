// export const speechToText = (audioBlob) =>
//   new Promise((resolve, reject) => {
//     const SpeechRecognition =
//       window.SpeechRecognition || window.webkitSpeechRecognition;

//     if (!SpeechRecognition) {
//       reject("Speech Recognition not supported in this browser");
//       return;
//     }

//     const recognition = new SpeechRecognition();
//     recognition.lang = "en-US";

//     recognition.onresult = (e) => resolve(e.results[0][0].transcript);
//     recognition.onerror = reject;

//     // If you have audioBlob, you can send it to Whisper or Gemini instead
//     recognition.start();
//   });
