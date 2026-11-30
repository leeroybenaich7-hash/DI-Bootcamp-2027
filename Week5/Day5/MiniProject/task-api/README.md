# Mini Project - Task Management API (Express + JSON file)

A small REST API to manage tasks. Tasks are saved in `data/tasks.json`
(read and written with `fs/promises`). The routes are in `routes/tasks.js`,
mounted on `/tasks` with `express.Router`.

## Run

```bash
npm install
npm start          # http://localhost:3000  (or PORT=4000 npm start)
```

## Routes

| Method | Path         | Description                         | Success |
|--------|--------------|-------------------------------------|---------|
| GET    | `/tasks`     | List all tasks                      | 200     |
| GET    | `/tasks/:id` | Get one task                        | 200     |
| POST   | `/tasks`     | Create a task                       | 201     |
| PUT    | `/tasks/:id` | Update a task (only the sent fields) | 200     |
| DELETE | `/tasks/:id` | Delete a task                       | 200     |

A task looks like:

```json
{ "id": 1, "title": "Buy milk", "description": "2 bottles", "completed": false, "createdAt": "..." }
```

## Validation and errors

- `title` is required (non-empty string) on POST; on PUT it is checked only if sent.
- `description` must be a string, `completed` must be `true` or `false`.
- `400` invalid data, invalid id or invalid JSON body
- `404` task or route not found
- `500` the JSON file could not be read or written

## Examples (curl)

```bash
curl -X POST localhost:3000/tasks -H "Content-Type: application/json" \
  -d '{"title":"Buy milk","description":"2 bottles"}'
curl localhost:3000/tasks
curl localhost:3000/tasks/1
curl -X PUT localhost:3000/tasks/1 -H "Content-Type: application/json" -d '{"completed":true}'
curl -X DELETE localhost:3000/tasks/1
```
