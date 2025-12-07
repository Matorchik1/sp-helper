// models/AllowedSite.js
const mongoose = require("mongoose");

const AllowedSiteSchema = new mongoose.Schema({
  url: { type: String, required: true, unique: true }
});

module.exports = mongoose.model("AllowedSite", AllowedSiteSchema);
