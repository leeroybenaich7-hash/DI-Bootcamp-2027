// Routes: link each URL + HTTP method to a controller (express.Router).
const express = require("express");
const usersController = require("../controllers/usersController");

const router = express.Router();

router.post("/register", usersController.register);
router.post("/login", usersController.login);
router.get("/users", usersController.getAllUsers);
router.get("/users/:id", usersController.getUserById);
router.put("/users/:id", usersController.updateUser);

module.exports = router;
