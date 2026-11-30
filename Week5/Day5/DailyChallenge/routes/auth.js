// Router for POST /register and POST /login
const express = require("express");
const bcrypt = require("bcrypt");
const { readUsers, writeUsers, isFilled, isEmail } = require("../models/users");

const router = express.Router();
const SALT_ROUNDS = 10;

// POST /register — create a new account
router.post("/register", async (req, res) => {
  const { name, lastName, email, username, password } = req.body || {};

  // 1. Validation: every field is required
  if (![name, lastName, email, username, password].every(isFilled)) {
    return res.status(400).json({ message: "All the fields are required" });
  }
  if (!isEmail(email.trim())) {
    return res.status(400).json({ message: "The email is not valid" });
  }

  try {
    const users = await readUsers();
    const cleanUsername = username.trim();
    const cleanEmail = email.trim().toLowerCase();

    // 2. If the username already exists, do not write to the file
    if (users.some((u) => u.username.toLowerCase() === cleanUsername.toLowerCase())) {
      return res.status(409).json({ message: "Username already exists" });
    }
    if (users.some((u) => u.email === cleanEmail)) {
      return res.status(409).json({ message: "Email already exists" });
    }

    // 3. The brief also says: "if the password already exists, do not write to the file".
    //    Passwords are hashed, so we compare the new password with every saved hash.
    for (const user of users) {
      if (await bcrypt.compare(password, user.password)) {
        return res.status(409).json({ message: "Password already exists, please choose another one" });
      }
    }

    // 4. Hash the password and save the new user
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const nextId = users.reduce((max, u) => Math.max(max, u.id), 0) + 1;
    users.push({
      id: nextId,
      name: name.trim(),
      lastName: lastName.trim(),
      email: cleanEmail,
      username: cleanUsername,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
    });
    await writeUsers(users);

    res.status(201).json({ message: `Hello ${cleanUsername}, your account is now created!` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error: could not save the user" });
  }
});

// POST /login — check the username and the password
router.post("/login", async (req, res) => {
  const { username, password } = req.body || {};

  if (!isFilled(username) || !isFilled(password)) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  try {
    const users = await readUsers();
    const user = users.find((u) => u.username.toLowerCase() === username.trim().toLowerCase());

    if (!user) {
      return res.status(404).json({ message: "Username is not registered" });
    }

    const passwordOk = await bcrypt.compare(password, user.password);
    if (!passwordOk) {
      return res.status(401).json({ message: "Wrong password" });
    }

    res.json({ message: `Hi ${user.username} welcome back again!` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error: could not read the users" });
  }
});

module.exports = router;
