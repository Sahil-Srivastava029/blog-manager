const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  blogContent: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

module.exports = mongoose.model('Blog', blogSchema);