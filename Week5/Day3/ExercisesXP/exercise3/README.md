# Exercise 3 - Books API (Express Router)

CRUD API for books. Routes live in `routes/books.js` and are mounted on `/books`.
Data is kept in memory (`const books = []`), so it is reset when the server restarts.

## Run

```bash
npm install
npm start          # http://localhost:3000
```

## Routes

| Method | Path         | Body (JSON)                                              | Description     |
|--------|--------------|----------------------------------------------------------|-----------------|
| GET    | `/books`     | -                                                        | Get all books   |
| POST   | `/books`     | `{ "title": "...", "author": "...", "publishedYear": 1949 }` | Add a book (201) |
| PUT    | `/books/:id` | any of `title`, `author`, `publishedYear`                | Update a book   |
| DELETE | `/books/:id` | -                                                        | Delete a book   |

Errors: `400` if `title` or `author` is missing (or nothing to update), `404` if the id does not exist.

## Example

```bash
curl -X POST http://localhost:3000/books -H "Content-Type: application/json" -d '{"title":"1984","author":"George Orwell","publishedYear":1949}'
```
