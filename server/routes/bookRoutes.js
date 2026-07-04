const express = require("express");

const router = express.Router();

const {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

router.get("/", getBooks);

router.get("/:id", getBookById);

router.post("/", protect, admin, createBook);

router.put("/:id", protect, admin, updateBook);

router.delete("/:id", protect, admin, deleteBook);

module.exports = router;