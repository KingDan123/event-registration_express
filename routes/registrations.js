// routes/registrations.js
const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');
const Event = require('../models/Event');
const { protect, organizer } = require('../middleware/auth');
// POST a new registration
router.post('/new', async (req, res) => {
    try {
        const { eventId, userId } = req.body;
        
        // Check if event exists
        const event = await Event.findById(eventId);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        // Check event capacity here
        if (event.registrations.length >= event.capacity) {
            return res.status(400).json({ message: 'Event is at full capacity' });
        }
        // Check if user is already registered
         const existingRegistration = await Registration.findOne({ event: eventId, user: userId });
        if (existingRegistration) {
            return res.status(400).json({ message: 'User is already registered for this event.' });
        }

        const newRegistration = new Registration({ event: eventId, user: userId });
        await newRegistration.save();

        // Link registration to the event
        event.registrations.push(newRegistration._id);
        await event.save();
        
        res.status(201).json({ message: 'Registration successful', registration: newRegistration });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});
// GET all users
router.get('/',protect,organizer,async(req,res)=>{
    try {
        const data=await Registration.find().populate('event');
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
})
// GET user's registrations
router.get('/:userId', protect,organizer,async (req, res) => {
    try {
        const registrations = await Registration.find({ user: req.params.userId }).populate('event');
        res.status(200).json(registrations);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE (cancel) a registration
router.delete('/:id', async (req, res) => {
    try {
        const registration = await Registration.findById(req.params.id);
        if (!registration) return res.status(404).json({ message: 'Registration not found' });

        // Remove registration from the event's list
        await Event.updateOne(
            { _id: registration.event },
            { $pull: { registrations: registration._id } }
        );

        await registration.deleteOne();
        res.status(200).json({ message: 'Registration successfully canceled' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;