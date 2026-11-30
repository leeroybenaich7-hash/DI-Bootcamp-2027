// Week 5 - Day 2 - Exercises XP
// 🌟 Exercise 1: Building a RESTful API
// Instructions
//   You're tasked with building a RESTful API for a blog platform.
//   Users should be able to create, read, update, and delete blog posts using different endpoints.
//   Create a directory named blog-api.
//   Inside the blog-api directory, open a terminal and run npm init to initialize a new Node.js project.
//   Install the express package by running npm install express in the terminal.
//   Create a file named server.js.
//   In server.js, require the express package and set up an Express app.
//   Create a data array to simulate a database. Each item in the array should represent a blog post
//   with properties like id, title, and content.
//   Implement the following routes using Express:
//     GET /posts: Return a list of all blog posts.
//     GET /posts/:id: Return a specific blog post based on its id.
//     POST /posts: Create a new blog post.
//     PUT /posts/:id: Update an existing blog post.
//     DELETE /posts/:id: Delete a blog post.
//   Implement error handling for invalid routes and server errors.
//   Start the Express app and listen on a specified port (e.g., 3000).

const express = require("express");

const app = express();
app.use(express.json());

// Fake database
let posts = [
  { id: 1, title: "My first post", content: "Hello, this is my first blog post!" },
  { id: 2, title: "Learning Node.js", content: "Today I learned how to build a server." },
  { id: 3, title: "Express is cool", content: "Express makes routes very easy." },
];

// GET /posts : all the posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// GET /posts/:id : one post
app.get("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  res.json(post);
});

// POST /posts : create a post
app.post("/posts", (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required" });
  }
  const newId = posts.length > 0 ? posts[posts.length - 1].id + 1 : 1;
  const newPost = { id: newId, title, content };
  posts.push(newPost);
  res.status(201).json(newPost);
});

// PUT /posts/:id : update a post
app.put("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  const { title, content } = req.body;
  if (title) post.title = title;
  if (content) post.content = content;
  res.json(post);
});

// DELETE /posts/:id : delete a post
app.delete("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }
  const deleted = posts.splice(index, 1);
  res.json({ message: "Post deleted", post: deleted[0] });
});

// Invalid routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Server errors
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ message: "Server error" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Blog API running on http://localhost:${PORT}`);
});
