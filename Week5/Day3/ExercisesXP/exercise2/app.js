// Week 5 - Day 3 - Exercises XP
// 🌟 Exercise 2: Building a RESTful API with Express Router (To-Do List)
// Instructions
//   You're tasked with creating a RESTful API for a to-do list application using Express.js.
//   The API should allow users to perform CRUD operations on to-do items.
//   Create a new directory, initialize a Node.js project and install the express package.
//   Create a routes folder and inside it, create a file named todos.js.
//   In todos.js, create an Express Router and use a simple array as a sample database:
//     const todos = [];
//   Implement the following routes:
//     - GET    /todos      : get all to-do items
//     - POST   /todos      : add a new to-do item
//     - PUT    /todos/:id  : update a to-do item by ID
//     - DELETE /todos/:id  : delete a to-do item by ID
//   Export the router.
//   In app.js, import the router and mount it on /todos.
//   Start the Express app and listen on port 3000.

const express = require("express");
const todosRouter = require("./routes/todos");

const app = express();

// Middleware to read JSON bodies
app.use(express.json());

// All the to-do routes start with /todos
app.use("/todos", todosRouter);

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`To-do API is running on port ${PORT}`);
});
