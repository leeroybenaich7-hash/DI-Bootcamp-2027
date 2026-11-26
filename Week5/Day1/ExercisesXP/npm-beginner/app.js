// Week 5 - Day 1 - Exercises XP : Node.js Introduction
// 🌟 Exercise 6: Simple NPM Package Usage
// Instructions
//   Create a directory named npm-beginner.
//   Inside the npm-beginner directory, open a terminal and run npm init to initialize a new Node.js project.
//   Install the chalk package, which provides easy coloring for terminal output, by running npm install chalk in the terminal.
//   Create a file named app.js inside the npm-beginner directory.
//   In app.js, require the chalk package and use it to color and style text in the terminal.
//   Write a simple script that uses chalk to print a colorful message.
//   Run app.js using Node.js and observe the colorful output in the terminal.
// Note: chalk version 4 is used because it still works with require (chalk 5 is ES module only)

const chalk = require("chalk");

console.log(chalk.blue("Hello from Node.js!"));
console.log(chalk.green.bold("This text is green and bold"));
console.log(chalk.yellow.underline("This one is yellow and underlined"));
console.log(chalk.bgMagenta.white(" White text on a magenta background "));
console.log(chalk.red("R") + chalk.yellow("A") + chalk.green("I") + chalk.cyan("N") + chalk.blue("B") + chalk.magenta("OW"));
