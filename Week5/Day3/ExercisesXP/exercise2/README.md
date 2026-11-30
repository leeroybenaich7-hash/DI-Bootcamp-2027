# Exercise 2 - To-Do List API (Express Router)

CRUD API for to-do items. Routes live in `routes/todos.js` and are mounted on `/todos`.
Data is kept in memory (`const todos = []`), so it is reset when the server restarts.

## Run

```bash
npm install
npm start          # http://localhost:3000
```

## Routes

| Method | Path         | Body (JSON)                          | Description          |
|--------|--------------|--------------------------------------|----------------------|
| GET    | `/todos`     | -                                    | Get all to-dos       |
| POST   | `/todos`     | `{ "title": "...", "completed": false }` | Add a to-do (201)    |
| PUT    | `/todos/:id` | `{ "title": "...", "completed": true }`  | Update a to-do       |
| DELETE | `/todos/:id` | -                                    | Delete a to-do       |

Errors: `400` if the title is missing or empty, `404` if the id does not exist.

## Example

```bash
curl -X POST http://localhost:3000/todos -H "Content-Type: application/json" -d '{"title":"Buy milk"}'
```
