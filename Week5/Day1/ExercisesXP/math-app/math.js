// Week 5 - Day 1 - Exercises XP : Node.js Introduction
// 🌟 Exercise 5: Creating and Using a Custom Module
// Instructions
//   Create a directory named math-app.
//   Inside the math-app directory, open a terminal and run npm init to initialize a new Node.js project.
//   Install the lodash package, a utility library, by running npm install lodash in the terminal.
//   Create a file named math.js inside the math-app directory.
//   In math.js, define a simple custom module that exports functions for addition and multiplication.
//   Create a file named app.js in the same directory.
//   In app.js, require the lodash package and the custom math module.
//   Use the exported functions from the math module and the utility functions from the lodash package to perform calculations.
//   Run app.js using Node.js and verify that the calculations are correct.

function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

module.exports = { add, multiply };
