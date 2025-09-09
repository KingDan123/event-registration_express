//start express
const express = require('express');
const app=express();
const cors = require('cors');
//to accept json
app.use(cors());
app.use(express.json());
//declear mongoose
const mongoose=require('mongoose');
//config .env
require('dotenv').config();
//dotenv.config();
//integrate with .env string
const mongoString = process.env.DB_STRING;
app.listen(process.env.PORT || PORT, () => {
    console.log(`Go catch the server at PORT ${process.env.PORT || PORT}`);
})
//db connect with test
mongoose.connect(mongoString);
const db=mongoose.connection;
db.on('error', (error) => {
    console.log(error)
})

db.once('connected', () => {
    console.log('Database Connected');
})

//call route
const eventRoutes = require('./routes/events');
const registrationRoutes = require('./routes/registrations');
const userRoutes=require('./routes/users')

app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRoutes);
app.use('/api/users',userRoutes);

app.get('/', (req, res) => {
    res.send('Event Registration API is running.');
});