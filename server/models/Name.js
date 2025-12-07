const mongoose = require('mongoose');

const NameSchema = new mongoose.Schema({
  ukName: { type: String, required: true, unique: true },    // українська форма
  ukVocative: { type: String, required: true },             // кличний відмінок
  ruVariants: { type: [String], default: [] },              // російські варіанти
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Name', NameSchema);