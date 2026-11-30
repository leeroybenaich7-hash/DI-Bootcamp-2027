// Week 5 - Day 2 - Daily Challenge: Emoji Guessing Game (front-end)
// Shows a random emoji with options, POSTs the guess with the Fetch API,
// displays the feedback, the score and the leaderboard.

let currentId = null;

const emojiDiv = document.getElementById("emoji");
const optionsDiv = document.getElementById("options");
const form = document.getElementById("guessForm");
const feedback = document.getElementById("feedback");
const scoreSpan = document.getElementById("score");
const hintP = document.getElementById("hint");
const leaderboardUl = document.getElementById("leaderboard");

async function loadQuestion() {
  const response = await fetch("/api/question");
  const data = await response.json();
  currentId = data.id;
  emojiDiv.textContent = data.emoji;
  hintP.textContent = "";
  optionsDiv.innerHTML = "";
  data.options.forEach((option) => {
    const label = document.createElement("label");
    label.innerHTML = `<input type="radio" name="guess" value="${option}"> ${option}`;
    optionsDiv.appendChild(label);
  });
}

async function loadLeaderboard() {
  const response = await fetch("/api/leaderboard");
  const top = await response.json();
  leaderboardUl.innerHTML = "";
  top.forEach((row, i) => {
    const li = document.createElement("li");
    li.textContent = `${i + 1}. ${row.player} - ${row.score}`;
    leaderboardUl.appendChild(li);
  });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const checked = form.querySelector("input[name=guess]:checked");
  if (!checked) {
    feedback.textContent = "Please choose an answer";
    return;
  }
  const player = document.getElementById("player").value.trim() || "Player";

  const response = await fetch("/api/guess", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ player, id: currentId, guess: checked.value }),
  });
  const result = await response.json();

  feedback.textContent = result.message;
  feedback.style.color = result.correct ? "green" : "red";
  scoreSpan.textContent = result.score;

  await loadLeaderboard();
  await loadQuestion();
});

document.getElementById("hintBtn").addEventListener("click", async () => {
  const response = await fetch(`/api/hint/${currentId}`);
  const data = await response.json();
  hintP.textContent = data.hint;
});

loadQuestion();
loadLeaderboard();
