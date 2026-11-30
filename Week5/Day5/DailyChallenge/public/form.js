// Shared script for register.html and login.html
// 1. The submit button stays disabled while one of the inputs is empty.
// 2. On submit, the data is sent as JSON with fetch, and the server message is shown on the page.

const form = document.querySelector("form");
const inputs = form.querySelectorAll("input");
const button = form.querySelector("button[type='submit']");
const messageBox = document.getElementById("message");

// Enable the button only when every input has a value
function updateButton() {
  const allFilled = Array.from(inputs).every((input) => input.value.trim() !== "");
  button.disabled = !allFilled;
}

inputs.forEach((input) => input.addEventListener("input", updateButton));
updateButton(); // start disabled

// Show a message under the form (green = success, red = error)
function showMessage(text, isSuccess) {
  messageBox.textContent = text;
  messageBox.className = isSuccess ? "message success" : "message error";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  // Build { name: value, ... } from the inputs
  const data = {};
  inputs.forEach((input) => {
    data[input.name] = input.value;
  });

  button.disabled = true;
  try {
    const response = await fetch(form.getAttribute("action"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    showMessage(result.message, response.ok);
    if (response.ok) {
      form.reset();
    }
  } catch (err) {
    showMessage("Could not reach the server, please try again.", false);
  }
  updateButton();
});
