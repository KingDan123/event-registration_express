// routes/events.js
const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const { protect, organizer } = require('../middleware/auth');
const User = require('../models/User');
// GET all events
router.get('/', protect,organizer,async (req, res) => {
    try {
        const events = await Event.find().select('-registrations');
        res.status(200).json(events);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET event details
router.get('/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });
        res.status(200).json(event);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new event
router.post('/new', protect,organizer,async (req, res) => {
    const { title, description, date, location, capacity,registrations } = req.body;
    
    // Create a new event instance
    const newEvent = new Event({
        title,
        description,
        date,
        location,
        capacity,
        registrations
    });

    try {
        // Save the event to the database
        const savedEvent = await newEvent.save();
        res.status(201).json(savedEvent);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

//UPDATE events

router.put('/:id',protect,organizer,async (req,res)=>{
            const id= req.params.id;
            const updateData=req.body;
            const options={new:true};
    
            const result= await Event.findByIdAndUpdate(id,updateData,options);
            res.send(result);
});
module.exports = router;