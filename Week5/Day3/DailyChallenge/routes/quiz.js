const express = require("express");
const quiz = require("../models/quiz");

const router = express.Router();

// GET /quiz - start (or restart) the quiz and display the first question
router.get("/", (req, res) => {
  quiz.startQuiz();
  res.json({
    message: "Quiz started! Send your answer with POST /quiz",
    questionNumber: 1,
    total: quiz.triviaQuestions.length,
    question: quiz.getCurrentQuestion(),
  });
});

// POST /quiz - submit an answer to the current question, then move to the next one
router.post("/", (req, res) => {
  if (quiz.isFinished()) {
    return res.status(400).json({
      message: "The quiz is over. See your score at GET /quiz/score or restart with GET /quiz",
    });
  }

  const { answer } = req.body || {};
  if (typeof answer !== "string" || answer.trim() === "") {
    return res.status(400).json({ message: "Please send an 'answer' field" });
  }

  const { isCorrect, correctAnswer } = quiz.submitAnswer(answer);
  const { score, total, answered } = quiz.getScore();

  const response = {
    feedback: isCorrect
      ? "Correct!"
      : `Incorrect. The correct answer was: ${correctAnswer}`,
    correct: isCorrect,
    score,
  };

  if (quiz.isFinished()) {
    response.finished = true;
    response.message = "Quiz finished! See your final score at GET /quiz/score";
  } else {
    response.finished = false;
    response.questionNumber = answered + 1;
    response.total = total;
    response.nextQuestion = quiz.getCurrentQuestion();
  }

  res.json(response);
});

// GET /quiz/score - display the final score
router.get("/score", (req, res) => {
  const { score, total, answered, finished } = quiz.getScore();

  if (!finished) {
    return res.json({
      message: `Quiz not finished yet (${answered}/${total} answered). Current score: ${score}`,
      score,
      total,
      finished,
    });
  }

  res.json({
    message: `Your final score is ${score}/${total}`,
    score,
    total,
    finished,
  });
});

module.exports = router;
