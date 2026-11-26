// Week 5 - Day 1 - Exercises XP : Node.js Introduction
// 🌟 Exercise 4: Todo List using ES6 module syntax
// Instructions
//   Create a directory named todoApp.
//   Inside the todoApp directory, create two files: todo.js and app.js.
//   In todo.js, define an ES6 module that exports a TodoList class.
//   The TodoList class should have methods to add tasks, mark tasks as complete, and list all tasks.
//   Export the TodoList class.
//   In app.js, import the TodoList class from the todo.js module.
//   Create an instance of the TodoList class.
//   Add a few tasks, mark some as complete, and list all tasks.
//   Run app.js and verify that the todo list operations are working correctly.
// (package.json contains "type": "module" so Node.js accepts the ES6 syntax)

import { TodoList } from "./todo.js";

const myTodos = new TodoList();

myTodos.addTask("Learn Node.js modules");
myTodos.addTask("Do the Daily Challenge");
myTodos.addTask("Push to GitHub");

myTodos.completeTask("Learn Node.js modules");
myTodos.completeTask("Push to GitHub");
myTodos.completeTask("Go to the moon");

myTodos.listTasks();
