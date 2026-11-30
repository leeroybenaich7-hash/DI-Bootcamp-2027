# Daily Challenge - Trivia Quiz Game (Express Router)

A small trivia quiz API. Questions and game state are in `models/quiz.js`,
the routes in `routes/quiz.js` (mounted on `/quiz`). State is kept in memory (one player).

## Run

```bash
npm install
npm start          # http://localhost:3000
```

## Routes

| Method | Path          | Description                                                        |
|--------|---------------|--------------------------------------------------------------------|
| GET    | `/quiz`       | Start (or restart) the quiz and show the first question            |
| POST   | `/quiz`       | Send `answer` (JSON or form) for the current question, get feedback and the next question |
| GET    | `/quiz/score` | Show the final score (or the score so far if not finished)         |

Answers are compared without caring about upper/lower case or extra spaces (`"  blue WHALE "` is correct).
Errors: `400` if `answer` is missing or if the quiz is already over.

## Example

```bash
curl http://localhost:3000/quiz
curl -X POST http://localhost:3000/quiz -H "Content-Type: application/json" -d '{"answer":"Paris"}'
curl -X POST http://localhost:3000/quiz -d "answer=Mars"
curl -X POST http://localhost:3000/quiz -H "Content-Type: application/json" -d '{"answer":"Shark"}'
curl http://localhost:3000/quiz/score
```
