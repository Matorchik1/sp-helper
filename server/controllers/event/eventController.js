const Event = require("../../models/event/Event");
const EventGroup = require("../../models/event/EventGroup");

module.exports = {

  async create(req, res) {
    try {
      const group = await EventGroup.findById(req.body.group);
      if (!group) return res.status(404).json({ error: "Group not found" });

      const event = await Event.create(req.body);
      res.json(event);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async getAll(req, res) {
    const events = await Event.find().populate("group");
    res.json(events);
  },

  async getOne(req, res) {
    try {
      const event = await Event.findById(req.params.id).populate("group");
      if (!event) return res.status(404).json({ error: "Event not found" });
      res.json(event);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const event = await Event.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
      if (!event) return res.status(404).json({ error: "Event not found" });

      res.json(event);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async delete(req, res) {
    try {
      await Event.findOneAndDelete({ _id: req.params.id }); // CASCADE
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

};
