import mongoose from "mongoose";

const hashtagSchema = new mongoose.Schema({
  hashtag: {
    type: String,
    required: true,
    unique: true
  },
  displayName: {    
    type: String,
    default: ""          
  },
  description: String,
  useName: {  
    type: Boolean,
    default: false
  },
  background: {          // фон
    type: String,
    default: "#f0f0f0"
  },
  group: {                // нове поле групи
    type: String,
    default: ""           // якщо не задано, буде порожнім
  }
}, { timestamps: true });

export default mongoose.model("Hashtag", hashtagSchema);
