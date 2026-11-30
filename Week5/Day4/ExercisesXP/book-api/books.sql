-- Run this file in your book database (see README.md)
-- "publishedYear" is in double quotes so PostgreSQL keeps the capital Y.
DROP TABLE IF EXISTS books;

CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  "publishedYear" INTEGER NOT NULL
);

INSERT INTO books (title, author, "publishedYear") VALUES
  ('The Hobbit', 'J.R.R. Tolkien', 1937),
  ('1984', 'George Orwell', 1949),
  ('The Alchemist', 'Paulo Coelho', 1988);
