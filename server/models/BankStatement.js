// models/BankStatement.js
import mongoose from "mongoose";

const bankStatementSchema = new mongoose.Schema({
  logo: {
    type: String, // URL или путь к файлу
    required: true,
  },
  name: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
    default: "",
  },
}, {
  timestamps: true, // добавит createdAt и updatedAt
});

const BankStatement = mongoose.model("BankStatement", bankStatementSchema);
export default BankStatement;
