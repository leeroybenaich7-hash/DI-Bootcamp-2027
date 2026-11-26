// Week 5 - Day 1 - Exercises XP : Node.js Introduction
// 🌟 Exercise 3: File Management using CommonJS syntax
// Instructions
//   Create a file named fileManager.js.
//   Inside fileManager.js, define a module that exports functions for reading and writing files.
//     Export functions named readFile and writeFile.
//     Implement the readFile function to read the content of a specified file using the fs module.
//     Implement the writeFile function to write content to a specified file using the fs module.
//   Create a file "Hello World.txt" containing the sentence "Hello World !! "
//   Create a file "Bye World.txt" containing the sentence "Bye World !! "
//   Create another file named app.js.
//   In app.js, import the functions from the fileManager.js module.
//   Use the imported functions to read the content of the "Hello World.txt" text file and then write to the "Bye World.txt" with the content "Writing to the file".
//   Run app.js and verify that the file reading and writing operations are successful.

const path = require("path");
const { readFile, writeFile } = require("./fileManager.js");

const helloPath = path.join(__dirname, "Hello World.txt");
const byePath = path.join(__dirname, "Bye World.txt");

const helloContent = readFile(helloPath);
console.log("Content of Hello World.txt: " + helloContent);

writeFile(byePath, "Writing to the file");
console.log("New content of Bye World.txt: " + readFile(byePath));
