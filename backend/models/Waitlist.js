const mongoose = require('mongoose');

const waitlistSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  position: { type: Number, required: true },
  joinedAt: { type: Date, default: Date.now },
  notified: { type: Boolean, default: false }
}, { timestamps: true });

// Prevent duplicate waitlist entries
waitlistSchema.index({ student: 1, event: 1 }, { unique: true });

module.exports = mongoose.model('Waitlist', waitlistSchema);