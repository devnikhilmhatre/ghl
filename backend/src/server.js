// server.js
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const userRoutes = require('./routes/users');

const app = express();
const port = process.env.PORT || 3001;

// Middleware to parse JSON requests
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('MongoDB connected successfully');
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err);
  });

// Use the routes
app.use('/api', userRoutes);  // All routes in userRoutes will be prefixed with "/api"

// A simple route
app.get('/ping', (req, res) => {
  res.send({ message: 'pong'});
});


// Start the server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
