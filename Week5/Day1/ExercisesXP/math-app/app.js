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

const _ = require("lodash");
const math = require("./math.js");

console.log("5 + 3 = " + math.add(5, 3));
console.log("4 x 6 = " + math.multiply(4, 6));

const numbers = [4, 8, 15, 16, 23, 42];
console.log("Numbers: " + numbers.join(", "));
console.log("Sum with lodash: " + _.sum(numbers));
console.log("Max with lodash: " + _.max(numbers));
console.log("Average with lodash: " + _.mean(numbers));

// Mix of both: double every number with our multiply function, then sum with lodash
const doubled = _.map(numbers, (n) => math.multiply(n, 2));
console.log("Doubled: " + doubled.join(", ") + " -> total: " + _.sum(doubled));
