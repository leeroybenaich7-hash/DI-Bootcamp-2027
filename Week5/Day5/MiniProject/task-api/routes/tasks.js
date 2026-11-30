// Router for /tasks — every route reads or writes data/tasks.json
const express = require("express");
const fs = require("fs/promises");
const path = require("path");

const router = express.Router();
const TASKS_FILE = path.join(__dirname, "..", "data", "tasks.json");

// ---------- File helpers ----------

// Read all the tasks from the JSON file
async function readTasks() {
  const content = await fs.readFile(TASKS_FILE, "utf-8");
  return content.trim() === "" ? [] : JSON.parse(content);
}

// Save all the tasks in the JSON file
async function writeTasks(tasks) {
  await fs.writeFile(TASKS_FILE, JSON.stringify(tasks, null, 2) + "\n");
}

// ---------- Validation ----------

// Check the body of a POST or PUT request.
// "partial" = true for PUT: the title is only checked if it is sent.
// Returns an error message, or null if everything is fine.
function validateTask(body, partial) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "The request body must be a JSON object";
  }
  const { title, description, completed } = body;

  if (!partial || title !== undefined) {
    if (typeof title !== "string" || title.trim() === "") {
      return "title is required and must be a non-empty string";
    }
  }
  if (description !== undefined && typeof description !== "string") {
    return "description must be a string";
  }
  if (completed !== undefined && typeof completed !== "boolean") {
    return "completed must be true or false";
  }
  if (partial && title === undefined && description === undefined && completed === undefined) {
    return "Send at least one field to update: title, description or completed";
  }
  return null;
}

// Turn ":id" into a number, or null if it is not a valid id
function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// ---------- Routes ----------

// GET /tasks — all the tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await readTasks();
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not read the tasks file" });
  }
});

// GET /tasks/:id — one task
router.get("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "The id must be a positive whole number" });
  }
  try {
    const tasks = await readTasks();
    const task = tasks.find((t) => t.id === id);
    if (!task) {
      return res.status(404).json({ error: `Task ${id} not found` });
    }
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not read the tasks file" });
  }
});

// POST /tasks — create a task
router.post("/", async (req, res) => {
  const error = validateTask(req.body, false);
  if (error) {
    return res.status(400).json({ error });
  }
  try {
    const tasks = await readTasks();
    // New id = biggest existing id + 1 (so ids are never reused after a delete)
    const nextId = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
    const newTask = {
      id: nextId,
      title: req.body.title.trim(),
      description: req.body.description ? req.body.description.trim() : "",
      completed: req.body.completed === true,
      createdAt: new Date().toISOString(),
    };
    tasks.push(newTask);
    await writeTasks(tasks);
    res.status(201).json(newTask);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not save the task" });
  }
});

// PUT /tasks/:id — update a task (only the fields that are sent)
router.put("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "The id must be a positive whole number" });
  }
  const error = validateTask(req.body, true);
  if (error) {
    return res.status(400).json({ error });
  }
  try {
    const tasks = await readTasks();
    const task = tasks.find((t) => t.id === id);
    if (!task) {
      return res.status(404).json({ error: `Task ${id} not found` });
    }
    const { title, description, completed } = req.body;
    if (title !== undefined) task.title = title.trim();
    if (description !== undefined) task.description = description.trim();
    if (completed !== undefined) task.completed = completed;
    task.updatedAt = new Date().toISOString();

    await writeTasks(tasks);
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not update the task" });
  }
});

// DELETE /tasks/:id — delete a task
router.delete("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "The id must be a positive whole number" });
  }
  try {
    const tasks = await readTasks();
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      return res.status(404).json({ error: `Task ${id} not found` });
    }
    const [deleted] = tasks.splice(index, 1);
    await writeTasks(tasks);
    res.json({ message: `Task ${id} deleted`, task: deleted });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not delete the task" });
  }
});

module.exports = router;
