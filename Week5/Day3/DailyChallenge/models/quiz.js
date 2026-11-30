// Trivia quiz model: the questions + the game state (kept in memory)

const triviaQuestions = [
  { question: "What is the capital of France?", answer: "Paris" },
  { question: "Which planet is known as the Red Planet?", answer: "Mars" },
  { question: "What is the largest mammal in the world?", answer: "Blue whale" },
];

// Game state (one single player, reset when the server restarts)
const state = {
  currentIndex: 0,
  score: 0,
};

// Start (or restart) the quiz from the first question
function startQuiz() {
  state.currentIndex = 0;
  state.score = 0;
}

function isFinished() {
  return state.currentIndex >= triviaQuestions.length;
}

// Returns the current question text, or null if the quiz is over
function getCurrentQuestion() {
  if (isFinished()) return null;
  return triviaQuestions[state.currentIndex].question;
}

// Checks the answer (case-insensitive, extra spaces ignored),
// updates the score and moves to the next question
function submitAnswer(userAnswer) {
  const current = triviaQuestions[state.currentIndex];
  const isCorrect =
    userAnswer.trim().toLowerCase() === current.answer.trim().toLowerCase();

  if (isCorrect) {
    state.score++;
  }
  state.currentIndex++;

  return { isCorrect, correctAnswer: current.answer };
}

function getScore() {
  return {
    score: state.score,
    total: triviaQuestions.length,
    answered: state.currentIndex,
    finished: isFinished(),
  };
}

module.exports = {
  triviaQuestions,
  startQuiz,
  isFinished,
  getCurrentQuestion,
  submitAnswer,
  getScore,
};
