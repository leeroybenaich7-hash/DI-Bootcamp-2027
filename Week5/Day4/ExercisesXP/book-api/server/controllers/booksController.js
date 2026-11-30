// Controllers: read the request, call the model, send the response.
const Books = require("../models/booksModel");

// GET /api/books
const getAllBooks = async (req, res, next) => {
  try {
    const books = await Books.getAllBooks();
    res.status(200).json(books);
  } catch (err) {
    next(err);
  }
};

// GET /api/books/:bookId
const getBookById = async (req, res, next) => {
  const bookId = Number(req.params.bookId);
  if (!Number.isInteger(bookId) || bookId < 1) {
    return res.status(404).json({ message: "Book not found" });
  }

  try {
    const book = await Books.getBookById(bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.status(200).json(book);
  } catch (err) {
    next(err);
  }
};

// POST /api/books
const createBook = async (req, res, next) => {
  const { title, author, publishedYear } = req.body || {};
  if (!title || !author || !publishedYear) {
    return res.status(400).json({ message: "title, author and publishedYear are required" });
  }
  if (!Number.isInteger(Number(publishedYear))) {
    return res.status(400).json({ message: "publishedYear must be a year, like 1997" });
  }

  try {
    const book = await Books.createBook({ title, author, publishedYear: Number(publishedYear) });
    res.status(201).json(book);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllBooks, getBookById, createBook };
