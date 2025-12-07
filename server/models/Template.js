import mongoose from "mongoose";

const templateSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["Чат", "Дзвінок"],
    required: true
  },
  name: {
    type: String,
    required: true
  },
  description: String,
  link: String,
  tags: [String],
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    default: null
  },
  showInPopup: {
    type: Boolean,
    default: false
  },
  note: String
}, { timestamps: true });

export default mongoose.model("Template", templateSchema);
