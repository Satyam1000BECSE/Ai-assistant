// models/ChatSession.js
const chatSessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("ChatSession", chatSessionSchema);