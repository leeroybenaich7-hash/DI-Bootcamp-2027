# Blog API (Express + Knex + PostgreSQL)

Week 5 - Day 4 - Exercises XP - Exercise 1.

## Setup

1. Create the database:
   ```bash
   createdb blog_db
   ```
2. Create the `posts` table and a few posts:
   ```bash
   psql -d blog_db -f posts.sql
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
   The API runs on http://localhost:3000

## Routes

| Method | URL          | What it does            |
| ------ | ------------ | ----------------------- |
| GET    | /posts       | List all posts          |
| GET    | /posts/:id   | Get one post            |
| POST   | /posts       | Create a post           |
| PUT    | /posts/:id   | Update a post           |
| DELETE | /posts/:id   | Delete a post           |

Body for POST / PUT (JSON): `{ "title": "...", "content": "..." }`

Unknown routes return `404`, unexpected errors return `500`.

## Folder structure

```
blog-api/
  server.js            -> starts Express, 404 and 500 middlewares
  posts.sql            -> table + sample data
  server/
    config/db.js       -> knex connection (reads .env)
    models/            -> database queries
    controllers/       -> request handlers
    routes/            -> Express router
```
