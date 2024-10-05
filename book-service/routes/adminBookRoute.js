const express = require("express");
const { addABook } = require("../controllers/bookController");
const { body, validationResult } = require("express-validator");
const { authenticateToken, isAdmin } = require("../middlewares/authMiddleware");
const router = express.Router();

router.post(
  "/add-book",
  authenticateToken,isAdmin,
  body("title").notEmpty().withMessage("Title is required"),
  body("author").notEmpty().withMessage("Author is required"),
  body("pages")
    .notEmpty()
    .withMessage("Pages is required")
    .isNumeric()
    .withMessage("Pages should be a number")
    .custom((value) => {
      if (value <= 0) {
        throw new Error("Pages should be a number above 0");
      }
      return true;
    }),
  body("description")
    .notEmpty()
    .withMessage("Description is required")
    .isLength({ min: 8 })
    .withMessage("Description is too short"),
  body("cover").notEmpty().withMessage("Cover is required"),
  body("pdf").notEmpty().withMessage("Pdf is required"),
  addABook
);


module.exports = router;
