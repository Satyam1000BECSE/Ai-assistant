// components/VoiceRecorder.jsx
import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Mic } from "lucide-react";
import { toast } from "react-toastify";

import { saveVoiceQuery } from "../api/voiceApi";
import { addMessage } from "../redux/chatSlice";
import { triggerStatsRefresh } from "../redux/statsSlice";

import { askGemini } from "../api/geminiChat";
import { speakText } from "../utils/browserTTs";
// import socket from "../socket";
// import { current } from "@reduxjs/toolkit";

// socket.emit("voice:start");
// ================= SPEECH TO TEXT =================
const speechToText = () =>
  new Promise((resolve) => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast.error("Speech recognition not supported");
      resolve("");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    let finalText = "";
    let timeout;

    recognition.onresult = (e) => {
      finalText = e.results[0][0].transcript;
    };

    recognition.onend = () => {
      clearTimeout(timeout);
      resolve(finalText);
    };

    recognition.start();

    // ⏳ listen max 6 seconds
    timeout = setTimeout(() => {
      recognition.stop();
    }, 6000);
  });

// ================= COMPONENT =================
const VoiceRecorder = () => {
  const dispatch = useDispatch();

  const [currentChatId, setCurrentChatId] = useState(null)

  // ✅ FIX: get user safely from redux
  const user = useSelector((state) => state.auth?.user);

  // 🔒 SINGLE RUN LOCK
  const isRunningRef = useRef(false);

  const startRecording = async () => {
    if (isRunningRef.current) {
      console.warn("Blocked duplicate call");
      return;
    }

    isRunningRef.current = true;
    console.log("START RECORDING CALLED (ONCE)");

    try {
      const startTime = performance.now();

      const userText = await speechToText();
      console.log("RAW SPEECH TEXT =>", userText);

      if (!userText || userText.trim().length < 5) {
        toast.error("Please speak clearly");
        return;
      }

      dispatch(addMessage({ type: "user", text: userText }));

      const aiReply = await askGemini(userText);
      dispatch(addMessage({ type: "ai", text: aiReply }));

      const latency = Number(
        ((performance.now() - startTime) / 1000).toFixed(2)
      );

      // 🔥 SAVE ANALYTICS
      await saveVoiceQuery({
        // userId: user?._id || null,
        chatId: currentChatId || null,
        queryText: userText,
        aiResponse: aiReply,
        latency,
        ttsPlayed: true,
      });

      dispatch(triggerStatsRefresh());

      speakText(aiReply);
    } catch (err) {
      console.error("Voice error:", err);
      toast.error("Voice processing failed");
    } finally {
      setTimeout(() => {
        isRunningRef.current = false;
      }, 500);
    }
  };

  return (
    <button
      onClick={startRecording}
      className="
        flex items-center gap-2
        px-5 py-3
        bg-blue-600 hover:bg-blue-700
        text-white font-semibold
        rounded-xl
        shadow-md
        transition duration-200
        active:scale-95
      "
    >
      <Mic size={20} />
      Speak
    </button>
  );
};

export default VoiceRecorder;


