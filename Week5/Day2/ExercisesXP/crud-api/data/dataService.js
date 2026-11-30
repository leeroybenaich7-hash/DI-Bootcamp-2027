// Week 5 - Day 2 - Exercises XP - Exercise 3
// Part 2: Creating a Data Module for Axios
//   Inside the crud-api directory, create a new directory named data.
//   Inside the data directory, create a new file named dataService.js.
//   In dataService.js, import the axios module and create a function named fetchPosts that makes a GET request
//   to the JSONPlaceholder API to fetch data for all posts.
//   Export the fetchPosts function.

const axios = require("axios");

const fetchPosts = async () => {
  const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
  return response.data;
};

module.exports = { fetchPosts };
