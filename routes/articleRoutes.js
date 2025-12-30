// routes/articleRoutes.js
const router = require("express").Router();
const Article = require("../models/Article");
const { auth } = require("../middleware/authMiddleware");

router.get("/", auth, async (req, res) => {
  const articles = await Article.find().populate("author");
  res.render("articleList", { articles });
});

router.get("/my", auth, async (req, res) => {
  const articles = await Article.find({ author: req.user.id });
  res.render("myArticles", { articles });
});

router.get("/new", auth, (req, res) => {
  res.render("articleForm");
});

router.post("/new", auth, async (req, res) => {
  await Article.create({
    title: req.body.title,
    content: req.body.content,
    author: req.user.id
  });
  res.redirect("/articles");
});

module.exports = router;
