// models/userModel.js
const mongoose = require('mongoose');

// Create a user schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
});

// Create a model based on the schema
const Users = mongoose.model('Users', userSchema);

module.exports = Users;
