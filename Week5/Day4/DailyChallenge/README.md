# User Management API (Express + bcrypt + Knex + PostgreSQL)

Week 5 - Day 4 - Daily Challenge.

## Setup

1. Create the database:
   ```bash
   createdb user_management_db
   ```
2. Create the `users` and `hashpwd` tables:
   ```bash
   psql -d user_management_db -f tables.sql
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

| Method | URL         | What it does                                              |
| ------ | ----------- | --------------------------------------------------------- |
| POST   | /register   | Create a user (password hashed with bcrypt, transaction)  |
| POST   | /login      | Check username + password                                 |
| GET    | /users      | List all users                                            |
| GET    | /users/:id  | Get one user                                              |
| PUT    | /users/:id  | Update email, username, first_name and/or last_name       |

Register body (JSON):
```json
{ "email": "jane@mail.com", "username": "jane", "password": "secret123", "first_name": "Jane", "last_name": "Doe" }
```

Login body (JSON): `{ "username": "jane", "password": "secret123" }`

Status codes: `201` registered, `400` missing fields, `401` wrong login,
`404` user or route not found, `409` username/email already taken, `500` server error.
Password hashes are never sent back.

## Folder structure

```
DailyChallenge/
  server.js            -> starts Express, 404 and 500 middlewares
  tables.sql           -> users + hashpwd tables
  server/
    config/db.js       -> knex connection (reads .env)
    models/            -> database queries (transaction for register)
    controllers/       -> request handlers (bcrypt hash / compare)
    routes/            -> express.Router
```
