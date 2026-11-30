// Week 5 - Day 5 - Mini Project
// Task Management API with Express.js and JSON File Storage
// Instructions
//   In this mini project, you'll build a Task Management API using Express.js.
//   The tasks are stored in a JSON file (data/tasks.json) and read/written with the fs module.
//
//   1. Set up a new Express.js project. Create a folder structure with an app.js file
//      and a data folder containing a tasks.json file.
//   2. Implement these routes:
//        - GET    /tasks     : get the list of all tasks
//        - GET    /tasks/:id : get one task by its id
//        - POST   /tasks     : create a new task
//        - PUT    /tasks/:id : update a task by its id
//        - DELETE /tasks/:id : delete a task by its id
//   3. Use the fs module to read and write the tasks in tasks.json.
//   4. Validate the data when creating or updating a task (e.g. the title is required).
//   5. Handle errors: file read/write errors (500) and invalid routes / data (400, 404).

const express = require("express");
const tasksRouter = require("./routes/tasks");

const app = express();
const PORT = process.env.PORT || 3000;

// Read JSON bodies (POST / PUT)
app.use(express.json());

// Home page: a tiny reminder of the available routes
app.get("/", (req, res) => {
  res.json({
    message: "Task Management API",
    routes: ["GET /tasks", "GET /tasks/:id", "POST /tasks", "PUT /tasks/:id", "DELETE /tasks/:id"],
  });
});

// All the task routes live in routes/tasks.js
app.use("/tasks", tasksRouter);

// Unknown route -> 404
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

// Error handler: invalid JSON body (400) or any unexpected error (500)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "The request body is not valid JSON" });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Task API running on http://localhost:${PORT}`);
});
