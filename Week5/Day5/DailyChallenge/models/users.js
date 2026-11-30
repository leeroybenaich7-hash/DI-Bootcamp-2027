// Small helpers shared by the routes: read / write data/users.json and validate the data
const fs = require("fs/promises");
const path = require("path");

const USERS_FILE = path.join(__dirname, "..", "data", "users.json");

// Read all the users from the JSON file
async function readUsers() {
  const content = await fs.readFile(USERS_FILE, "utf-8");
  return content.trim() === "" ? [] : JSON.parse(content);
}

// Save all the users in the JSON file
async function writeUsers(users) {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2) + "\n");
}

// Never send the password hash to the client
function publicUser(user) {
  const { password, ...rest } = user;
  return rest;
}

// true if the value is a string with something else than spaces in it
function isFilled(value) {
  return typeof value === "string" && value.trim() !== "";
}

// Very simple email check: something@something.something
function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

module.exports = { readUsers, writeUsers, publicUser, isFilled, isEmail };
