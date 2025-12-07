const mongoose = require('mongoose');

const SRReactionSchema = new mongoose.Schema({
  date: {
    type: Date,
    default: Date.now,
  },
  chatId: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['like', 'dislike'],
    required: true,
  },

  // SR по місяцю
  monthSrPercent: Number,
  monthBonus: String,
  monthPoints: Number,

  // SR по тижню
  weekSrPercent: Number,
  weekBonus: String,
  weekPoints: Number,

  month: { type: Number, required: true },
  week: { type: Number, required: true },
});

module.exports = mongoose.model('SRReaction', SRReactionSchema);
  