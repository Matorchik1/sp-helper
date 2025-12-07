const mongoose = require("mongoose");
const Event = require("./Event");


const EventGroupSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  color: {
    type: String,
    required: true
  }
}, { timestamps: true });

// BLOCK DELETE if group has events
EventGroupSchema.pre("findOneAndDelete", async function(next) {
  const id = this.getQuery()["_id"];
  const count = await Event.countDocuments({ group: id });
  if (count > 0) {
    return next(new Error("Cannot delete group: it has related events"));
  }
  next();
});

module.exports = mongoose.model("EventGroup", EventGroupSchema);
