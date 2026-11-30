// Week 5 - Day 4 - Daily Challenge: User Management API with registration and login
// Instructions
//   Build a user management API using Express, express.Router, bcrypt and knex (PostgreSQL).
//   Users can register, log in, see the list of users, see one user and update a user.
//   Database: two tables
//     users   -> id, email, username, first_name, last_name
//     hashpwd -> id, username, password (the password is stored HASHED with bcrypt, never in clear)
//   Use the folder structure: server/config, server/controllers, server/models, server/routes.
//   Routes (with express.Router):
//     POST /register  -> hash the password with bcrypt, then insert the user in "users"
//                        AND the hashed password in "hashpwd" inside a knex transaction
//                        (if one insert fails, nothing is saved).
//     POST /login     -> check the username exists and compare the password with the bcrypt hash.
//     GET  /users     -> get all users
//     GET  /users/:id -> get one user by id
//     PUT  /users/:id -> update a user by id
//   Handle errors: 400 missing fields, 401 wrong login, 404 user not found,
//   409 username/email already taken, 500 server error.
//   Never send a password hash back in a response.

require("dotenv").config({ quiet: true });
const express = require("express");
const usersRouter = require("./server/routes/usersRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// /register, /login and /users are all in the same router
app.use("/", usersRouter);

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
  console.log(`User Management API running on http://localhost:${PORT}`);
});
