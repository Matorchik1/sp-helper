// controllers/allowedSiteController.js
const AllowedSite = require("../models/AllowedSite");

// GET /api/sites
exports.getAllSites = async (req, res) => {
  try {
    const sites = await AllowedSite.find();
    res.json(sites);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/sites
exports.createSite = async (req, res) => {
  try {
    const site = new AllowedSite(req.body);
    await site.save();
    res.status(201).json(site);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// PUT /api/sites/:id
exports.updateSite = async (req, res) => {
  try {
    const site = await AllowedSite.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!site) return res.status(404).json({ error: "Not found" });
    res.json(site);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE /api/sites/:id
exports.deleteSite = async (req, res) => {
  try {
    const site = await AllowedSite.findByIdAndDelete(req.params.id);
    if (!site) return res.status(404).json({ error: "Not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
