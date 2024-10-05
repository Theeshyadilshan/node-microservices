const { validationResult } = require("express-validator");
const { uploadImageToDrive, createSlug } = require("../utils/util");
const fs = require("fs");
const Book = require("../models/bookModel");
const { sendToExchange } = require("../event_bus/producer");

exports.addABook = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { title, pages, description, author, cover, pdf } = req.body;
  const coverUrl = await uploadImageToDrive(cover, "pusthakaleImages");
  const pdfUrl = await uploadImageToDrive(pdf, "pusthakalePdfs");
  const slug = createSlug(title);
  const book = new Book({
    title,
    pages,
    description,
    author,
    slug,
    cover: coverUrl,
    pdf: pdfUrl,
  });
  const createdBook = await book.save();
  await sendToExchange("add-book", createdBook);

  res.status(201).json({ msg: "Book was added successfully" });
};

exports.getBooks = async (req, res) => {
  try {
    const latestBooks = await Book.find().sort({ published: -1 }).limit(12);
    return res.status(200).json({ books: latestBooks });
  } catch (error) {
    console.error("Error fetching latest books:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
exports.getBookBySlug = async (req, res) => {
  try {
    const slug = req.params.slug;
    const book = await Book.findOne({ slug });
    return res.status(200).json({ book: book });
  } catch (error) {
    console.error("Error fetching book:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

exports.incrementBookDownloads = async (req, res) => {
  try {
    const id = req.params.id;
    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    // Increment the download count by 1
    book.downloads = (book.downloads || 0) + 1;
    await book.save();

    // Return the updated book
    return res.status(200).json({ msg: "Success" });
  } catch (error) {
    console.error("Error fetching book:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

exports.getTotalNumberOfBooks = async (req, res) => {
  try {
    const totalBooks = await Book.countDocuments();
    return res.status(200).json({ totalBooks: totalBooks });
  } catch (error) {
    return res.status(500).json({ totalBooks: 0 });
  }
};

exports.getPaginatedBooks = async (req, res) => {
  const { page } = req.params;
  const limit = 10;
  try {
    const skip = (page - 1) * limit;
    const books = await Book.find().skip(skip).limit(limit).exec();
    const totalBooks = await Book.countDocuments();

    const totalPages = Math.ceil(totalBooks / limit);
    const latestPage = totalPages === 0 ? 1 : totalPages;

    return res.status(200).json({
      books,
      latestPage,
    });
  } catch (error) {
    return res.status(500).json({ error });
  }
};

exports.searchBooks = async (req, res) => {
  try {
    const { search } = req.query;
    const conditions = {};

    if (search) {
      // Search for the keyword in both title and author fields
      conditions.$or = [
        { title: new RegExp(search, "i") }, // Case-insensitive search for title
        { author: new RegExp(search, "i") }, // Case-insensitive search for author
      ];
    }

    const books = await Book.find(conditions).limit(10);

    return res.status(200).json({
      books,
    });
  } catch (error) {
    return res.status(500).json({
      error,
    });
  }
};

exports.updateBook = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const bookId = req.params.id;
  const { title, pages, description, author, cover, pdf } = req.body;

  try {
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ errors: [{ msg: "Book not found" }] });
    }

    // Update book properties
    if (title) {
      book.title = title;
      book.slug = createSlug(title); // Update the slug if the title changes
    }
    if (pages) book.pages = pages;
    if (description) book.description = description;
    if (author) book.author = author;

    // Handle cover image upload if provided
    if (cover) {
      book.cover = await uploadImageToDrive(cover, "pusthakaleImages");
    }

    // Handle PDF upload if provided
    if (pdf) {
      book.pdf = await uploadImageToDrive(pdf, "pusthakalePdfs");
    }

    const updatedBook = await book.save();
    await sendToExchange("update-book", updatedBook);

    res
      .status(200)
      .json({ msg: "Book was updated successfully", book: updatedBook });
  } catch (error) {
    res.status(500).json({ errors: [{ msg: "Server Error" }] });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const bookId = req.params.id;

    // Check if the book exists
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ errors: [{ msg: "boo not found" }] });
    }

    // Delete the book
    await Book.findByIdAndDelete(bookId);
    await sendToExchange("delete-book", bookId);
    res.status(200).json({ msg: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ errors: [{ msg: "Server Error" }] });
  }
};
