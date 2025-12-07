// server/models/HighlightWord.js
import mongoose from "mongoose";

const highlightWordSchema = new mongoose.Schema({
  word: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  color: {
    type: String,
    default: "red"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("HighlightWord", highlightWordSchema);
