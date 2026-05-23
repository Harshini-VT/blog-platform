const router = require("express").Router();
const Post = require("../models/Post");
const auth = require("../middleware/auth");

router.post("/", auth, async (req, res) => {

  try {

    const post = new Post({
      title: req.body.title,
      content: req.body.content,
      author: req.user.username
    });

    await post.save();

    res.json(post);

  } catch (err) {
    res.status(500).json(err);
  }
});

router.get("/", async (req, res) => {

  const posts = await Post.find().sort({ createdAt: -1 });

  res.json(posts);
});

router.put("/:id", auth, async (req, res) => {

  await Post.findByIdAndUpdate(req.params.id, req.body);

  res.json({ msg: "Post Updated" });
});

router.delete("/:id", auth, async (req, res) => {

  await Post.findByIdAndDelete(req.params.id);

  res.json({ msg: "Post Deleted" });
});

module.exports = router;