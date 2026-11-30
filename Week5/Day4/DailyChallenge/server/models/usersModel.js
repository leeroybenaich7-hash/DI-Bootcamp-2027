// Model: the only place that talks to the "users" and "hashpwd" tables.
const db = require("../config/db");

// Public columns: the password hash is NOT in this list
const USER_COLUMNS = ["id", "email", "username", "first_name", "last_name"];

// Saves the user and the hashed password together.
// knex.transaction: if one of the two inserts fails, both are cancelled (rollback).
const createUser = (user, hashedPassword) => {
  return db.transaction(async (trx) => {
    const [newUser] = await trx("users").insert(user).returning(USER_COLUMNS);

    await trx("hashpwd").insert({
      username: newUser.username,
      password: hashedPassword,
    });

    return newUser; // reaching this line = commit
  });
};

const getAllUsers = () => {
  return db("users").select(USER_COLUMNS).orderBy("id");
};

const getUserById = (id) => {
  return db("users").select(USER_COLUMNS).where({ id }).first();
};

const getUserByUsername = (username) => {
  return db("users").select(USER_COLUMNS).where({ username }).first();
};

// Only used by the login: returns the stored hash for this username
const getPasswordHash = async (username) => {
  const row = await db("hashpwd").select("password").where({ username }).first();
  return row ? row.password : null;
};

// If the username changes, hashpwd follows thanks to ON UPDATE CASCADE (see tables.sql)
const updateUser = async (id, changes) => {
  const [user] = await db("users").where({ id }).update(changes).returning(USER_COLUMNS);
  return user; // undefined if no user has this id
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  getUserByUsername,
  getPasswordHash,
  updateUser,
};
