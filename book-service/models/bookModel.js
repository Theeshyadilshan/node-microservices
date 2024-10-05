const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  pages: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  cover: {
    type: String, // Assuming cover is a URL or a file path
    required: true,
  },
  pdf: {
    type: String, // Assuming pdf is a URL or a file path
    required: true,
  },
  published: {
    type: Date,
    default: Date.now,
  },
  downloads: {
    type: Number,
    default: 0,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
  },
});

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;
