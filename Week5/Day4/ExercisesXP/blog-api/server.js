// Week 5 - Day 4 - Exercises XP
// Exercise 1: Building a RESTful API with Database Integration
// Instructions
//   You're tasked with building a RESTful API for a blog platform, this time with a real database.
//   Users should be able to create, read, update, and delete blog posts using different endpoints.
//   Create a directory named blog-api and run npm init inside it.
//   Install the packages: express, pg, knex and dotenv.
//   Set up a PostgreSQL database with a table named posts (columns: id, title, content).
//   Organise the code in a server folder:
//     server/config      -> database connection (knex)
//     server/models      -> functions that query the database
//     server/controllers -> functions that handle the requests
//     server/routes      -> the Express routes
//   Implement the following routes:
//     GET /posts: Return a list of all blog posts.
//     GET /posts/:id: Return a specific blog post based on its id.
//     POST /posts: Create a new blog post.
//     PUT /posts/:id: Update an existing blog post.
//     DELETE /posts/:id: Delete a blog post.
//   Implement error handling for invalid routes and server errors.
//   Start the Express app and listen on a specified port (e.g., 3000).

require("dotenv").config({ quiet: true });
const express = require("express");
const postsRouter = require("./server/routes/postsRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// All the /posts routes live in their own router file
app.use("/posts", postsRouter);

// 404 - no route matched the request
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

// Error middleware - something went wrong in a route (database down, bug...)
// (Express sets err.status = 400 itself when the JSON body is invalid)
app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Internal server error" : err.message });
});

app.listen(PORT, () => {
  console.log(`Blog API running on http://localhost:${PORT}`);
});
