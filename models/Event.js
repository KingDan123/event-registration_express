const mongoose=require('mongoose');

const eventSchema=new mongoose.Schema({
    title:{type:String, required:true},
    description: { type: String, required: true },
    date: { type: Date, required: true },
    location: { type: String, required: true },
    organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    capacity: { type: Number, default: Infinity },
    registrations: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Registration' }]
});

module.exports=mongoose.model('Event',eventSchema);