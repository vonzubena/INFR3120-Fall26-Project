
let mongoose = require('mongoose');

// Information we store for each registered user
let userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: true
  }
});

// Create the User model
module.exports = mongoose.model('User', userSchema);
