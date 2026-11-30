// Model: the only place that talks to the "posts" table.
const db = require("../config/db");

const getAllPosts = () => {
  return db("posts").select("id", "title", "content").orderBy("id");
};

const getPostById = (id) => {
  return db("posts").select("id", "title", "content").where({ id }).first();
};

const createPost = async ({ title, content }) => {
  const [post] = await db("posts")
    .insert({ title, content })
    .returning(["id", "title", "content"]);
  return post;
};

const updatePost = async (id, { title, content }) => {
  const [post] = await db("posts")
    .where({ id })
    .update({ title, content })
    .returning(["id", "title", "content"]);
  return post; // undefined if no post has this id
};

const deletePost = async (id) => {
  const [post] = await db("posts")
    .where({ id })
    .del()
    .returning(["id", "title", "content"]);
  return post; // undefined if no post has this id
};

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost };
