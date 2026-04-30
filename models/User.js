const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    trim: true
  },
  address: {
    location: {
      type: String,
      required: true
    }
  }
});

module.exports = mongoose.model('User', userSchema);