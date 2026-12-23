const express = require("express");
const router = express.Router();

const libraryController = require("../controllers/libraryController");

router.get("/", libraryController.getBooks);
router.get("/books/new", libraryController.getNewBook);
router.post("/books", libraryController.addBook);

router.get("/books/:id", libraryController.getBook);
router.get("/books/:id/edit", libraryController.getEditBook);
router.post("/books/:id/edit", libraryController.editBook);

router.post("/books/:id/delete", libraryController.deleteBook);
router.post("/books/:id/borrow", libraryController.borrowBook);
router.post("/books/:id/return", libraryController.returnBook);

module.exports = router;