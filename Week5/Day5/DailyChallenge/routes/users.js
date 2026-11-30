// Router for /users — the password hashes are never sent back
const express = require("express");
const bcrypt = require("bcrypt");
const { readUsers, writeUsers, publicUser, isFilled, isEmail } = require("../models/users");

const router = express.Router();
const SALT_ROUNDS = 10;
const EDITABLE_FIELDS = ["name", "lastName", "email", "username", "password"];

// Turn ":id" into a number, or null if it is not a valid id
function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// GET /users — all the users (without passwords)
router.get("/", async (req, res) => {
  try {
    const users = await readUsers();
    res.json(users.map(publicUser));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error: could not read the users" });
  }
});

// GET /users/:id — one user (without password)
router.get("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ message: "The id must be a positive whole number" });
  }
  try {
    const users = await readUsers();
    const user = users.find((u) => u.id === id);
    if (!user) {
      return res.status(404).json({ message: `User ${id} not found` });
    }
    res.json(publicUser(user));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error: could not read the users" });
  }
});

// PUT /users/:id — update the fields that are sent
router.put("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ message: "The id must be a positive whole number" });
  }

  const body = req.body || {};
  const fields = EDITABLE_FIELDS.filter((field) => body[field] !== undefined);

  // Validation
  if (fields.length === 0) {
    return res.status(400).json({ message: `Send at least one field to update: ${EDITABLE_FIELDS.join(", ")}` });
  }
  const emptyField = fields.find((field) => !isFilled(body[field]));
  if (emptyField) {
    return res.status(400).json({ message: `${emptyField} must be a non-empty string` });
  }
  if (body.email !== undefined && !isEmail(body.email.trim())) {
    return res.status(400).json({ message: "The email is not valid" });
  }

  try {
    const users = await readUsers();
    const user = users.find((u) => u.id === id);
    if (!user) {
      return res.status(404).json({ message: `User ${id} not found` });
    }

    // The new username / email must not belong to another user
    if (body.username !== undefined) {
      const taken = users.some(
        (u) => u.id !== id && u.username.toLowerCase() === body.username.trim().toLowerCase()
      );
      if (taken) return res.status(409).json({ message: "Username already exists" });
    }
    if (body.email !== undefined) {
      const taken = users.some((u) => u.id !== id && u.email === body.email.trim().toLowerCase());
      if (taken) return res.status(409).json({ message: "Email already exists" });
    }

    if (body.name !== undefined) user.name = body.name.trim();
    if (body.lastName !== undefined) user.lastName = body.lastName.trim();
    if (body.email !== undefined) user.email = body.email.trim().toLowerCase();
    if (body.username !== undefined) user.username = body.username.trim();
    if (body.password !== undefined) user.password = await bcrypt.hash(body.password, SALT_ROUNDS);
    user.updatedAt = new Date().toISOString();

    await writeUsers(users);
    res.json({ message: `User ${id} updated`, user: publicUser(user) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error: could not update the user" });
  }
});

module.exports = router;
