// Controllers: read the request, call the model, send the response.
// Any unexpected error is passed to next() -> the 500 error middleware in server.js.
const Posts = require("../models/postsModel");

// Turns "12" into 12, returns null if the id is not a positive whole number
const parseId = (value) => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

const getAllPosts = async (req, res, next) => {
  try {
    const posts = await Posts.getAllPosts();
    res.json(posts);
  } catch (err) {
    next(err);
  }
};

const getPostById = async (req, res, next) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "Invalid post id" });

  try {
    const post = await Posts.getPostById(id);
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (err) {
    next(err);
  }
};

const createPost = async (req, res, next) => {
  const { title, content } = req.body || {};
  if (!title || !content) {
    return res.status(400).json({ error: "title and content are required" });
  }

  try {
    const post = await Posts.createPost({ title, content });
    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
};

const updatePost = async (req, res, next) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "Invalid post id" });

  const { title, content } = req.body || {};
  if (!title && !content) {
    return res.status(400).json({ error: "Send a title and/or a content to update" });
  }

  try {
    const post = await Posts.updatePost(id, { title, content });
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (err) {
    next(err);
  }
};

const deletePost = async (req, res, next) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "Invalid post id" });

  try {
    const post = await Posts.deletePost(id);
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json({ message: "Post deleted", post });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost };
