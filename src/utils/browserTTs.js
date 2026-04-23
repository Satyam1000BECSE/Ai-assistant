// utils/browserTTs.js
export const speakText = (text) => {
  if (!("speechSynthesis" in window)) {
    alert("Text to Speech not supported in this browser");
    return;
  }

  // Stop any previous speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-IN";
  utterance.rate = 1;
  utterance.pitch = 1;
  utterance.volume = 1;

  window.speechSynthesis.speak(utterance);
};