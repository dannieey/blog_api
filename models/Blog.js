const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],  // валидация
  },
  body: {
    type: String,
    required: [true, 'Body is required'],   // валидация
  },
  author: {
    type: String,
    default: 'Anonymous',
  },
}, { timestamps: true }); // добавляет createdAt и updatedAt

module.exports = mongoose.model('Blog', blogSchema);
