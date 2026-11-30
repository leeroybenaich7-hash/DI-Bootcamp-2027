const express = require("express");

const router = express.Router();

// Sample database (in memory, reset when the server restarts)
const books = [];
let nextId = 1;

// GET /books - get all books
router.get("/", (req, res) => {
  res.json(books);
});

// POST /books - add a new book
router.post("/", (req, res) => {
  const { title, author, publishedYear } = req.body || {};

  if (!title || !author) {
    return res.status(400).json({ message: "The fields 'title' and 'author' are required" });
  }

  const newBook = {
    id: nextId++,
    title,
    author,
    publishedYear,
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT /books/:id - update a book by ID
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  const { title, author, publishedYear } = req.body || {};

  if (title === undefined && author === undefined && publishedYear === undefined) {
    return res.status(400).json({ message: "Send at least one field to update" });
  }

  // Only change the fields that were sent
  if (title !== undefined) book.title = title;
  if (author !== undefined) book.author = author;
  if (publishedYear !== undefined) book.publishedYear = publishedYear;

  res.json(book);
});

// DELETE /books/:id - delete a book by ID
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  const deleted = books.splice(index, 1)[0];
  res.json({ message: "Book deleted", book: deleted });
});

module.exports = router;
