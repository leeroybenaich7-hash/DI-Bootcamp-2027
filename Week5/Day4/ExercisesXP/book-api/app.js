// Week 5 - Day 4 - Exercises XP
// Exercise 2: Building a Basic CRUD API with Express.js and PostgreSQL
// Instructions
//   In this exercise, you'll build a basic CRUD API using Express.js and a PostgreSQL database.
//   Your task is to create routes to manage a collection of books.
//   Create a new directory named book-api and initialize a Node.js project (npm init).
//   Install the packages: express, pg, knex and dotenv.
//   Create a file named app.js, require express and set up an Express app.
//   Set up a PostgreSQL database with a table named books
//   (columns: id, title, author, publishedYear).
//   Use the same folder structure as Exercise 1: server/config, server/controllers,
//   server/models, server/routes.
//   Implement the "read all" route: GET /api/books -> return a JSON list of all books.
//   Implement the "read" route: GET /api/books/:bookId -> return the book with status 200,
//   or a 404 status with the message "Book not found".
//   Implement the "create" route: POST /api/books -> add the new book from the request body
//   and return it with status 201 (Created).
//   Start the app on port 5000 and print a message in the console when the server is running.

require("dotenv").config({ quiet: true });
const express = require("express");
const booksRouter = require("./server/routes/booksRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use("/api/books", booksRouter);

// 404 - no route matched the request
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

// Error middleware - unexpected error (database down, bug...)
// (Express sets err.status = 400 itself when the JSON body is invalid)
app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Internal server error" : err.message });
});

app.listen(PORT, () => {
  console.log(`Book API server is running on http://localhost:${PORT}`);
});
