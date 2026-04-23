// pages / Chat.jsx
import { useSelector } from "react-redux";
import VoiceRecorder from "../components/VoiceRecorder";

const Chat = () => {
  const messages = useSelector((state) => state.chat.messages);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center mb-6">
          AI Voice Chat
        </h2>

        <div className="flex flex-col space-y-3 mb-6 max-h-[400px] overflow-y-auto">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`p-3 rounded-lg text-sm ${
                msg.type === "ai"
                  ? "bg-green-100 text-green-800 self-start"
                  : "bg-blue-100 text-blue-800 self-end"
              }`}
            >
              <b className="block mb-1">
                {msg.type === "ai" ? "AI" : "YOU"}
              </b>
              {msg.text}
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <VoiceRecorder />
        </div>
      </div>
    </div>
  );
};

export default Chat;


