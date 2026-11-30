// Week 5 - Day 2 - Daily Challenge: Emoji Guessing Game
// Instructions
//   Create a fun emoji guessing game using an Express API.
//   The game will present players with a random emoji and a set of options. Players need to guess
//   the correct name of the emoji from the given options.
//   The game will keep track of the player's score and provide feedback on their guesses.
//
// Requirements:
//   Set up an Express server to handle the game.
//   Create an array of emoji objects, each containing the emoji character and its corresponding name.
//   Generate a random emoji from the array and select a few incorrect options as distractors.
//   Using a form, present the player with the random emoji and multiple choice options (including the correct name).
//   Allow the player to submit their guess. Get the data from the form and POST it, using the Fetch API.
//   Check if the guess is correct and update the player's score.
//   Provide feedback to the player, indicating whether their guess was correct or not.
//   Continue presenting new emojis and options for the player to guess.
//   Keep track of the player's total score.
//   Implement a leaderboard to show the top scores.
//
// Advanced Features (Optional) done here:
//   - "hint" feature that gives the first letter of the emoji's name.

const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const emojis = [
  { emoji: "😀", name: "Smile" },
  { emoji: "🐶", name: "Dog" },
  { emoji: "🌮", name: "Taco" },
  { emoji: "🐱", name: "Cat" },
  { emoji: "🍕", name: "Pizza" },
  { emoji: "🚗", name: "Car" },
  { emoji: "⚽", name: "Football" },
  { emoji: "🌙", name: "Moon" },
  { emoji: "🎸", name: "Guitar" },
  { emoji: "🍎", name: "Apple" },
];

// Scores of each player: { name: score }
const scores = {};

// Shuffle an array (simple version)
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// GET /api/question : a random emoji + 4 options
app.get("/api/question", (req, res) => {
  const index = Math.floor(Math.random() * emojis.length);
  const correct = emojis[index];
  const others = emojis.filter((e) => e.name !== correct.name);
  const distractors = shuffle([...others]).slice(0, 3).map((e) => e.name);
  const options = shuffle([correct.name, ...distractors]);
  res.json({ id: index, emoji: correct.emoji, options });
});

// GET /api/hint/:id : first letter of the answer
app.get("/api/hint/:id", (req, res) => {
  const item = emojis[Number(req.params.id)];
  if (!item) {
    return res.status(404).json({ message: "Emoji not found" });
  }
  res.json({ hint: `It starts with "${item.name[0]}"` });
});

// POST /api/guess : check the answer and update the score
app.post("/api/guess", (req, res) => {
  const { player, id, guess } = req.body;
  const item = emojis[Number(id)];
  if (!player || !item || !guess) {
    return res.status(400).json({ message: "Player, id and guess are required" });
  }
  if (scores[player] === undefined) {
    scores[player] = 0;
  }
  const correct = guess === item.name;
  if (correct) {
    scores[player] += 1;
  }
  res.json({
    correct,
    answer: item.name,
    message: correct ? "Correct! Well done 🎉" : `Wrong! It was ${item.name}`,
    score: scores[player],
  });
});

// GET /api/leaderboard : top 5 scores
app.get("/api/leaderboard", (req, res) => {
  const top = Object.entries(scores)
    .map(([player, score]) => ({ player, score }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
  res.json(top);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Emoji game running on http://localhost:${PORT}`);
});
