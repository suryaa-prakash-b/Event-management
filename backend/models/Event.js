const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['Hackathon', 'Paper Presentation', 'Cultural Event', 'Workshop'], 
    required: true 
  },
  department: { 
    type: String, 
    enum: ['CSE', 'AI&DS', 'ECE', 'EEE', 'MECH', 'CIVIL'], 
    required: true 
  },
  date: { type: Date, required: true },
  venue: { type: String, required: true },
  totalSeats: { type: Number, required: true },
  registeredCount: { type: Number, default: 0 },
  facultyCoordinator: { type: String, required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

// Virtual field for remaining seats
eventSchema.virtual('remainingSeats').get(function() {
  return this.totalSeats - this.registeredCount;
});

eventSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Event', eventSchema);