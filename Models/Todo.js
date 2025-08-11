const mongoose = require('mongoose');
const Schema = require('mongoose').Schema;

const TodoSchema = new Schema({
  title: {
    type: String,
    required: true,     // Title is required
    trim: true          // Remove whitespace from both ends
  },
  description: {
    type: String,
    required: true,     // Title is required                          
    }       
}, {
  timestamps: true      // Automatically manage createdAt and updatedAt fields
});

module.exports = mongoose.model('Todo', TodoSchema); 