# Daily Challenge - User Management API (Express + bcrypt + JSON file)

Registration and login with hashed passwords. Users are saved in `data/users.json`.

```
app.js            Express app: serves public/, mounts the routers
routes/auth.js    POST /register, POST /login
routes/users.js   GET /users, GET /users/:id, PUT /users/:id
models/users.js   read / write users.json, small validation helpers
public/           register.html, login.html, form.js, style.css
```

## Run

```bash
npm install
npm start          # http://localhost:3000  (or PORT=4000 npm start)
```

Then open http://localhost:3000/register.html and http://localhost:3000/login.html.
The submit button stays disabled while an input is empty; the server message is shown under the form.

## Routes

| Method | Path         | Body                                               | Answer |
|--------|--------------|----------------------------------------------------|--------|
| POST   | `/register`  | `name, lastName, email, username, password`        | 201 `Hello <username>, your account is now created!` |
| POST   | `/login`     | `username, password`                               | 200 `Hi <username> welcome back again!` |
| GET    | `/users`     | -                                                  | 200 list of users (no passwords) |
| GET    | `/users/:id` | -                                                  | 200 one user (no password) |
| PUT    | `/users/:id` | any of `name, lastName, email, username, password` | 200 updated user |

## Errors

- `400` missing / empty field, invalid email, invalid id, invalid JSON body
- `401` `Wrong password`
- `404` `Username is not registered`, user or route not found
- `409` `Username already exists`, `Email already exists`, `Password already exists, please choose another one`
- `500` the JSON file could not be read or written

Note: the brief says that if the username **or the password** already exist, nothing is written.
Passwords are stored hashed, so `/register` compares the new password with every saved hash
using `bcrypt.compare`. This follows the brief, but in a real app you would not refuse a password
because someone else uses it (it tells the visitor that this password exists).
