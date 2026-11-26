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

export class TodoList {
  constructor() {
    this.tasks = [];
  }

  addTask(title) {
    this.tasks.push({ title: title, done: false });
    console.log("Task added: " + title);
  }

  completeTask(title) {
    const task = this.tasks.find((t) => t.title === title);
    if (task) {
      task.done = true;
      console.log("Task completed: " + title);
    } else {
      console.log("Task not found: " + title);
    }
  }

  listTasks() {
    console.log("--- My todo list ---");
    this.tasks.forEach((task, index) => {
      const status = task.done ? "[x]" : "[ ]";
      console.log(index + 1 + ". " + status + " " + task.title);
    });
  }
}
