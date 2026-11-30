-- Run this file in your blog database (see README.md)
DROP TABLE IF EXISTS posts;

CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL
);

INSERT INTO posts (title, content) VALUES
  ('First post', 'Hello world, this is my first blog post.'),
  ('Learning Express', 'Express makes it easy to build an API with Node.js.'),
  ('Knex and PostgreSQL', 'Knex is a query builder: we write JavaScript, it writes the SQL.');
