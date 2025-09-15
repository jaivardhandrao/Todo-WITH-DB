require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const taskRoutes = require('./routes/task'); 

const app = express();
const PORT = process.env.PORT || 5666;

// Middleware
app.use(cors());
app.use(express.json()); // This parses JSON bodies

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Connected to Atlast MongoDb ✅");
    })
    .catch((error) => {
        console.error('MongoDB connection error:', error);
    });

// console.log("Server is working correctly ✅");

app.use('/api/tasks', taskRoutes);

app.get('/test', (req , res) => {
    res.json({ message: 'Todo API is running! ✅' });
});

app.listen(PORT , ()=>{
    console.log("Server is running fine! ✅");
})