// Week 5 - Day 3 - Exercises XP
// 🌟 Exercise 1: Simple Express App with Routes
// Instructions
//   Create a new directory for your project and navigate to it in the terminal.
//   Initialize a new Node.js project and install the express package.
//   Create a new file named app.js in the project directory.
//   Create a routes folder and inside it, create a file named index.js.
//   In routes/index.js, create an Express Router (express.Router()) and define two routes:
//     - GET /       : the homepage
//     - GET /about  : the "About Us" page
//   Export the router.
//   In app.js, import the router and mount it with app.use().
//   Start the Express app and listen on port 3000.

const express = require("express");
const indexRouter = require("./routes/index");

const app = express();

// Mount the router on the root path
app.use("/", indexRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
