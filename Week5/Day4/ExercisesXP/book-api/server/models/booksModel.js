// Model: the only place that talks to the "books" table.
const db = require("../config/db");

const COLUMNS = ["id", "title", "author", "publishedYear"];

const getAllBooks = () => {
  return db("books").select(COLUMNS).orderBy("id");
};

const getBookById = (id) => {
  return db("books").select(COLUMNS).where({ id }).first();
};

const createBook = async ({ title, author, publishedYear }) => {
  const [book] = await db("books")
    .insert({ title, author, publishedYear })
    .returning(COLUMNS);
  return book;
};

module.exports = { getAllBooks, getBookById, createBook };
