const express = require('express');
const Waitlist = require('../models/Waitlist');
const Event = require('../models/Event');
const Registration = require('../models/Registration');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Join waitlist
router.post('/join/:eventId', auth, async (req, res) => {
  try {
    const eventId = req.params.eventId;
    const studentId = req.user._id;

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if already registered
    const existingRegistration = await Registration.findOne({
      student: studentId,
      event: eventId
    });

    if (existingRegistration) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }

    // Check if already in waitlist
    const existingWaitlist = await Waitlist.findOne({
      student: studentId,
      event: eventId
    });

    if (existingWaitlist) {
      return res.status(400).json({ message: 'Already in waitlist for this event' });
    }

    // Get next position in waitlist
    const waitlistCount = await Waitlist.countDocuments({ event: eventId });
    const position = waitlistCount + 1;

    // Create waitlist entry
    const waitlistEntry = new Waitlist({
      student: studentId,
      event: eventId,
      position
    });

    await waitlistEntry.save();

    res.status(201).json({ 
      message: 'Added to waitlist successfully', 
      position,
      waitlistEntry 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get waitlist for event (Admin only)
router.get('/event/:eventId', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' });
    }

    const waitlist = await Waitlist.find({ 
      event: req.params.eventId 
    })
    .populate('student', 'name email rollNumber department')
    .sort({ position: 1 });
    
    res.json(waitlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user's waitlist entries
router.get('/my-waitlist', auth, async (req, res) => {
  try {
    const waitlist = await Waitlist.find({ 
      student: req.user._id 
    }).populate('event');
    
    res.json(waitlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Process waitlist when someone cancels registration
router.post('/process/:eventId', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' });
    }

    const eventId = req.params.eventId;
    
    // Get first person in waitlist
    const firstInWaitlist = await Waitlist.findOne({ 
      event: eventId 
    }).sort({ position: 1 }).populate('student');

    if (!firstInWaitlist) {
      return res.json({ message: 'No one in waitlist' });
    }

    // Create registration for first person in waitlist
    const registration = new Registration({
      student: firstInWaitlist.student._id,
      event: eventId
    });

    await registration.save();

    // Update event registered count
    await Event.findByIdAndUpdate(eventId, {
      $inc: { registeredCount: 1 }
    });

    // Remove from waitlist
    await Waitlist.findByIdAndDelete(firstInWaitlist._id);

    // Update positions for remaining waitlist
    await Waitlist.updateMany(
      { event: eventId, position: { $gt: firstInWaitlist.position } },
      { $inc: { position: -1 } }
    );

    res.json({ 
      message: 'Waitlist processed successfully',
      registeredStudent: firstInWaitlist.student.name
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;