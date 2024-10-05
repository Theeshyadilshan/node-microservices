const { validationResult } = require("express-validator");
const Comment = require("../models/commentModel");

exports.addAComment = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const userId = req.JWTUser._id;
  const { comment, bookId } = req.body;
  const newComment = new Comment({
    comment,
    bookId,
    userId,
  });
  await newComment.save();
  res.status(201).json({ msg: "Comment was added successfully" });
};

exports.getCommentsByBookId = async (req, res) => {
  const bookId = req.params.bookId;
  try {
    const comments = await Comment.find({ bookId })
      .populate("userId", "name image")
      .sort({ published: -1 }) // Sort by the "published" field in descending order (latest first)
      .exec();

    if (!comments.length) {
      return res
        .status(404)
        .json({ errors: [{ msg: "No comments found for this book" }] });
    }

    res.status(200).json(comments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ errors: [{ msg: "Server error" }] });
  }
};


exports.deleteCommentById = async (req, res) => {
  const commentId = req.params.commentId;

  try {
    // Assuming you have a Comment model
    const comment = await Comment.findById(commentId);

    if (!comment) {
      return res.status(404).json({ errors: [{ msg: "Comment not found" }] });
    }
    const user = req.JWTUser;
    if (comment.userId.toString() === user._id || user.isAdmin) {
      await Comment.findByIdAndDelete(commentId);
    } else {
      return res.status(403).json({ errors: [{ msg: "Unauthorized" }] });
    }

    res.status(200).json({ msg: "Comment deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ errors: [{ msg: "Server error" }] });
  }
};
