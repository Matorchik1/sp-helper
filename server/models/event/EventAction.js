const mongoose = require("mongoose");

const EventActionSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: true
  },

  stepNumber: {
    type: Number,
    required: true
  },

  actionType: {
    type: String,
    enum: ["text", "gif"],
    required: true
  },

  description: {
    type: String
  },

  content: {
    type: String,
    required: true
  }

}, { timestamps: true });

EventActionSchema.index({ event: 1, stepNumber: 1 }, { unique: true });

module.exports = mongoose.model("EventAction", EventActionSchema);
