const express = require("express");

const router = express.Router();

// Homepage
router.get("/", (req, res) => {
  res.send("<h1>Homepage</h1><p>Welcome to our website!</p>");
});

// About Us page
router.get("/about", (req, res) => {
  res.send("<h1>About Us</h1><p>We are learning Express routers.</p>");
});

module.exports = router;
