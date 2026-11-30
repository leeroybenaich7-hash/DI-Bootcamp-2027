// Week 5 - Day 3 - Daily Challenge
// Trivia Quiz Game with Express.js and Express Router
// Instructions
//   In this daily challenge, you'll create a simple trivia quiz game using Express.js and the Express Router.
//   Users can answer trivia questions, receive feedback on their answers and see their final score.
//
//   1. Set up a new Express.js application.
//   2. Create a trivia quiz model with hard-coded questions and answers:
//        const triviaQuestions = [
//          { question: "What is the capital of France?", answer: "Paris" },
//          { question: "Which planet is known as the Red Planet?", answer: "Mars" },
//          { question: "What is the largest mammal in the world?", answer: "Blue whale" },
//        ];
//   3. Implement these routes with an Express Router:
//        - GET  /quiz       : start the quiz and display the first question
//        - POST /quiz       : submit an answer to the current question and move to the next question
//        - GET  /quiz/score : display the user's final score at the end of the quiz
//   4. Keep track of the user's score, give feedback on whether the answer is correct or incorrect,
//      and show the next question after the user answers.
//   5. Use simple in-memory state to store the current question and the score.

const express = require("express");
const quizRouter = require("./routes/quiz");

const app = express();

// Read the answer from a JSON body or from a classic HTML form
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/quiz", quizRouter);

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found. Start the quiz with GET /quiz" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Trivia Quiz is running on port ${PORT}`);
});
