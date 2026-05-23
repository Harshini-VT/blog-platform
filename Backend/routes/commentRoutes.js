const router = require("express").Router();
const Comment = require("../models/Comment");
const auth = require("../middleware/auth");

router.post("/", auth, async (req, res) => {

  const comment = new Comment({
    postId: req.body.postId,
    username: req.user.username,
    text: req.body.text
  });

  await comment.save();

  res.json(comment);
});

router.get("/:postId", async (req, res) => {

  const comments = await Comment.find({
    postId: req.params.postId
  });

  res.json(comments);
});

module.exports = router;