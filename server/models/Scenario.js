// server/models/Scenario.js
import mongoose from "mongoose";

const scenarioSchema = new mongoose.Schema({
  name: {                   // <-- додано назву сценарію
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ["Чат", "Дзвінок"],
    required: true
  },
  templates: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Template"
  }]
}, { timestamps: true });

export default mongoose.model("Scenario", scenarioSchema);
