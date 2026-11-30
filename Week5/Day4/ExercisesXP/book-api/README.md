# Book API (Express + Knex + PostgreSQL)

Week 5 - Day 4 - Exercises XP - Exercise 2.

## Setup

1. Create the database:
   ```bash
   createdb book_db
   ```
2. Create the `books` table and a few books:
   ```bash
   psql -d book_db -f books.sql
   ```
3. Copy the environment file and fill in your PostgreSQL user and password:
   ```bash
   cp .env.example .env
   ```
4. Install the packages and start the server:
   ```bash
   npm install
   npm start
   ```
   The console shows `Book API server is running on http://localhost:5000`.

## Routes

| Method | URL                 | What it does                                  |
| ------ | ------------------- | --------------------------------------------- |
| GET    | /api/books          | List all books                                |
| GET    | /api/books/:bookId  | One book (200), or 404 `Book not found`       |
| POST   | /api/books          | Create a book, returns it with status 201     |

Body for POST (JSON): `{ "title": "Dune", "author": "Frank Herbert", "publishedYear": 1965 }`

## Folder structure

```
book-api/
  app.js               -> starts Express on port 5000
  books.sql            -> table + sample data
  server/
    config/db.js       -> knex connection (reads .env)
    models/            -> database queries
    controllers/       -> request handlers
    routes/            -> Express router
```
