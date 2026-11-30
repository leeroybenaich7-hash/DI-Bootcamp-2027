// Week 5 - Day 5 - Daily Challenge
// User Management API with Registration and Login using Express.js, Bcrypt, and JSON File Storage
// Instructions
//   Part I
//     Create 2 HTML files (register.html and login.html):
//       - register.html: a form with 5 inputs: Name, Last Name, Email, Username and Password.
//       - login.html: a form with 2 inputs: Username and Password.
//     The submit button stays disabled until all the inputs are filled.
//     When the form is submitted, the data is sent to the server and the server message
//     is displayed on the page.
//
//   Part II
//     Create an Express app that uses express.Router, bcrypt and a JSON file (data/users.json):
//       - POST /register : hash the password with bcrypt and save the user in users.json.
//         If the username or the password already exist, do not write to the file and
//         send back a message (e.g. "Username already exists").
//         Otherwise answer "Hello <username>, your account is now created!".
//       - POST /login    : check the username and the password (bcrypt.compare).
//         Success: "Hi <username> welcome back again!"
//         Unknown username: "Username is not registered". Wrong password: "Wrong password".
//       - GET  /users     : get all the users
//       - GET  /users/:id : get one user by id
//       - PUT  /users/:id : update one user by id
//     Handle the errors: file read/write errors, invalid data and incorrect credentials.

const express = require("express");
const path = require("path");
const authRouter = require("./routes/auth");
const usersRouter = require("./routes/users");

const app = express();
const PORT = process.env.PORT || 3000;

// Read JSON bodies sent with fetch
app.use(express.json());

// Serve the HTML pages (public/register.html, public/login.html)
app.use(express.static(path.join(__dirname, "public")));

// "/" -> the register page
app.get("/", (req, res) => {
  res.redirect("/register.html");
});

// POST /register and POST /login
app.use("/", authRouter);

// GET /users, GET /users/:id, PUT /users/:id
app.use("/users", usersRouter);

// Unknown route -> 404
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` });
});

// Error handler: invalid JSON body (400) or any unexpected error (500)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "The request body is not valid JSON" });
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`User Management API running on http://localhost:${PORT}`);
  console.log(`Register page: http://localhost:${PORT}/register.html`);
  console.log(`Login page:    http://localhost:${PORT}/login.html`);
});
