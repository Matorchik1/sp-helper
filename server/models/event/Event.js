const mongoose = require("mongoose");
const EventAction = require("./EventAction");

const EventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  group: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "EventGroup",
    required: true
  }
}, { timestamps: true });

// CASCADE DELETE (delete event actions when event is removed)
EventSchema.pre("findOneAndDelete", async function(next) {
  const eventId = this.getQuery()["_id"];
  await EventAction.deleteMany({ event: eventId });
  next();
});

module.exports = mongoose.model("Event", EventSchema);
