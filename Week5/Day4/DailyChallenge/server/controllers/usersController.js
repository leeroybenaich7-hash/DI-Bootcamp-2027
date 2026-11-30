// Controllers: read the request, call the model, send the response.
const bcrypt = require("bcrypt");
const Users = require("../models/usersModel");

const SALT_ROUNDS = 10;

// PostgreSQL error code for "unique value already exists"
const UNIQUE_VIOLATION = "23505";

// Turns "12" into 12, returns null if the id is not a positive whole number
const parseId = (value) => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

// Sends a 409 if the error is a duplicate username/email, otherwise lets the 500 handler do it
const handleDuplicate = (err, res, next) => {
  if (err.code === UNIQUE_VIOLATION) {
    const field = (err.constraint || "").includes("email") ? "Email" : "Username";
    return res.status(409).json({ error: `${field} already exists` });
  }
  next(err);
};

// POST /register
const register = async (req, res, next) => {
  const { email, username, password, first_name, last_name } = req.body || {};
  if (!email || !username || !password || !first_name || !last_name) {
    return res.status(400).json({
      error: "email, username, password, first_name and last_name are required",
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await Users.createUser(
      { email, username, first_name, last_name },
      hashedPassword
    );
    res.status(201).json({ message: "User registered", user });
  } catch (err) {
    handleDuplicate(err, res, next);
  }
};

// POST /login
const login = async (req, res, next) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: "username and password are required" });
  }

  try {
    const hash = await Users.getPasswordHash(username);
    // Same message for "unknown user" and "wrong password": we don't tell which one is wrong
    const isValid = hash ? await bcrypt.compare(password, hash) : false;
    if (!isValid) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    const user = await Users.getUserByUsername(username);
    res.json({ message: `Welcome back ${user.first_name}!`, user });
  } catch (err) {
    next(err);
  }
};

// GET /users
const getAllUsers = async (req, res, next) => {
  try {
    const users = await Users.getAllUsers();
    res.json(users);
  } catch (err) {
    next(err);
  }
};

// GET /users/:id
const getUserById = async (req, res, next) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "Invalid user id" });

  try {
    const user = await Users.getUserById(id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    next(err);
  }
};

// PUT /users/:id
const updateUser = async (req, res, next) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "Invalid user id" });

  // Only these fields can be changed here (the password is not one of them)
  const { email, username, first_name, last_name } = req.body || {};
  const changes = {};
  if (email) changes.email = email;
  if (username) changes.username = username;
  if (first_name) changes.first_name = first_name;
  if (last_name) changes.last_name = last_name;

  if (Object.keys(changes).length === 0) {
    return res.status(400).json({
      error: "Send at least one field: email, username, first_name or last_name",
    });
  }

  try {
    const user = await Users.updateUser(id, changes);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ message: "User updated", user });
  } catch (err) {
    handleDuplicate(err, res, next);
  }
};

module.exports = { register, login, getAllUsers, getUserById, updateUser };
