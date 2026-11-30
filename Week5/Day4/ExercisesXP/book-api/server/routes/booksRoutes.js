// Routes: link each URL + HTTP method to a controller.
const express = require("express");
const booksController = require("../controllers/booksController");

const router = express.Router();

router.get("/", booksController.getAllBooks);
router.get("/:bookId", booksController.getBookById);
router.post("/", booksController.createBook);

module.exports = router;
