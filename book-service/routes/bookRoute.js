const express = require("express");
const { getBooks, getBookBySlug, incrementBookDownloads, getTotalNumberOfBooks, getPaginatedBooks, searchBooks, updateBook, deleteBook } = require("../controllers/bookController");
const { isAdmin, authenticateToken } = require("../middlewares/authMiddleware");
const router = express.Router();


router.get("/get-books",getBooks)
router.get("/get-book-by-slug/:slug",getBookBySlug)
router.patch("/increment-downloads/:id",incrementBookDownloads)
router.get("/total-books",authenticateToken,isAdmin,getTotalNumberOfBooks)
router.get("/paginated-books/:page",authenticateToken,isAdmin,getPaginatedBooks)
router.get("/search-books",searchBooks)
router.patch("/update-book/:id",authenticateToken,isAdmin,updateBook)
router.delete("/delete-book/:id",authenticateToken,isAdmin,deleteBook)

module.exports = router;
