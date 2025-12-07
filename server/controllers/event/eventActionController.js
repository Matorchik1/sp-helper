const EventAction = require("../../models/event/EventAction");
const Event = require("../../models/event/Event");

module.exports = {

  async create(req, res) {
    try {
      const event = await Event.findById(req.body.event);
      if (!event) return res.status(404).json({ error: "Event not found" });

      const action = await EventAction.create(req.body);
      res.json(action);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async getAll(req, res) {
    const actions = await EventAction.find().populate("event");
    res.json(actions);
  },

  async getOne(req, res) {
    try {
      const action = await EventAction.findById(req.params.id).populate("event");
      if (!action) return res.status(404).json({ error: "Action not found" });
      res.json(action);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async getByEvent(req, res) {
    const actions = await EventAction
      .find({ event: req.params.eventId })
      .sort({ stepNumber: 1 });

    res.json(actions);
  },

  async update(req, res) {
    try {
      const action = await EventAction.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
      if (!action) return res.status(404).json({ error: "Action not found" });
      res.json(action);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async delete(req, res) {
    try {
      const action = await EventAction.findOneAndDelete({ _id: req.params.id });
      if (!action) return res.status(404).json({ error: "Action not found" });

      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

};
