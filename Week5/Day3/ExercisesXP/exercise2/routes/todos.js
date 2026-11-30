const express = require("express");

const router = express.Router();

// Sample database (in memory, reset when the server restarts)
const todos = [];
let nextId = 1;

// GET /todos - get all to-do items
router.get("/", (req, res) => {
  res.json(todos);
});

// POST /todos - add a new to-do item
router.post("/", (req, res) => {
  const { title, completed } = req.body || {};

  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ message: "The field 'title' is required" });
  }

  const newTodo = {
    id: nextId++,
    title: title.trim(),
    completed: completed === true,
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// PUT /todos/:id - update a to-do item by ID
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ message: "To-do not found" });
  }

  const { title, completed } = req.body || {};

  if (title === undefined && completed === undefined) {
    return res.status(400).json({ message: "Send a 'title' and/or 'completed' field" });
  }
  if (title !== undefined) {
    if (typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({ message: "The field 'title' cannot be empty" });
    }
    todo.title = title.trim();
  }
  if (completed !== undefined) {
    todo.completed = Boolean(completed);
  }

  res.json(todo);
});

// DELETE /todos/:id - delete a to-do item by ID
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = todos.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "To-do not found" });
  }

  const deleted = todos.splice(index, 1)[0];
  res.json({ message: "To-do deleted", todo: deleted });
});

module.exports = router;
