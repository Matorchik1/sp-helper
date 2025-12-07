// server/models/Category.js
import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["Чат", "Дзвінок"],
    required: true
  },
  name: {
    type: String,
    required: true,
  }
}, { timestamps: true });

export default mongoose.model("Category", categorySchema);
