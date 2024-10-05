const express = require("express");
const { addAComment, getCommentsByBookId, deleteCommentById } = require("../controllers/commentController");
const { body, validationResult } = require("express-validator");
const { authenticateToken } = require("../middlewares/authMiddleware");
const router = express.Router();

router.post(
  "/add-comment",
  authenticateToken,
  body("comment").notEmpty().withMessage("Comment is required"),
  body("bookId").notEmpty().withMessage("Book is required"),
  addAComment
);
router.get('/get-comments/:bookId',getCommentsByBookId)
router.delete('/delete-comment/:commentId',authenticateToken,deleteCommentById)

module.exports = router;
