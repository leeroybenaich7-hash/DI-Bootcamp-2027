// Week 5 - Day 3 - Exercises XP
// 🌟 Exercise 3: Building a CRUD API with Express Router (Books)
// Instructions
//   You're building a simple CRUD API for managing books using Express.js and the Express Router.
//   Create a new directory, initialize a Node.js project and install the express package.
//   Create a routes folder and inside it, create a file named books.js.
//   In books.js, create an Express Router and use a simple array as a sample database:
//     const books = [];
//   Implement the following routes:
//     - GET    /books      : get all books
//     - POST   /books      : add a new book
//     - PUT    /books/:id  : update a book by ID
//     - DELETE /books/:id  : delete a book by ID
//   Export the router.
//   In app.js, import the router and mount it on /books.
//   Start the Express app and listen on port 3000.

const express = require("express");
const booksRouter = require("./routes/books");

const app = express();

// Middleware to read JSON bodies
app.use(express.json());

// All the book routes start with /books
app.use("/books", booksRouter);

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Books API is running on port ${PORT}`);
});
