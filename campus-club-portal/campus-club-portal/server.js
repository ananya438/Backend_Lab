// server.js - starting point of the project
require('dotenv').config();              // read values from .env file
const express = require('express');
const mongoose = require('mongoose');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
app.use(express.json());                 // lets us read JSON sent in request body

// all student APIs start with /api/students
app.use('/api/students', studentRoutes);

// 404 handler - runs when no route matched
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint not found' });
});

// Error handler - runs when any error happens (4 parameters = error handler)
app.use((err, req, res, next) => {
  // wrong JSON sent by user
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Invalid JSON in request body' });
  }
  // MongoDB duplicate key error (code 11000)
  if (err.code === 11000) {
    return res.status(409).json({ success: false, message: 'Email or Student ID already registered' });
  }
  // anything else: log for us, but show a simple message to user
  console.error(err);
  res.status(500).json({ success: false, message: 'Something went wrong on the server' });
});

// connect to MongoDB first, then start the server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.PORT || 5000, () => console.log('Server running'));
  })
  .catch((err) => console.log('MongoDB connection failed:', err.message));
