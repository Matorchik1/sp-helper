const EventGroup = require("../../models/event/EventGroup");

module.exports = {

  async create(req, res) {
    try {
      const group = await EventGroup.create(req.body);
      res.json(group);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async getAll(req, res) {
    const groups = await EventGroup.find();
    res.json(groups);
  },

  async getOne(req, res) {
    try {
      const group = await EventGroup.findById(req.params.id);
      if (!group) return res.status(404).json({ error: "Group not found" });
      res.json(group);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const group = await EventGroup.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
      if (!group) return res.status(404).json({ error: "Group not found" });
      res.json(group);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async delete(req, res) {
    try {
      await EventGroup.findOneAndDelete({ _id: req.params.id });
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
