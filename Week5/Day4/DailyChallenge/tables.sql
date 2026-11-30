-- Run this file in your user management database (see README.md)
DROP TABLE IF EXISTS hashpwd;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  username VARCHAR(50) NOT NULL UNIQUE,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL
);

-- The password is stored as a bcrypt hash, never in clear text.
-- If a username changes in "users", it changes here too (ON UPDATE CASCADE).
CREATE TABLE hashpwd (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE
    REFERENCES users (username) ON UPDATE CASCADE ON DELETE CASCADE,
  password VARCHAR(255) NOT NULL
);
