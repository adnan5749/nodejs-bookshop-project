// routes/public.js
const express = require("express");
const router = express.Router();
const books = require("../data/booksdb");

// Task 1: Get all books
router.get("/books", (req, res) => {
  res.json(books);
});

// Task 2: Get book by ISBN
router.get("/books/isbn/:isbn", (req, res) => {
  const book = books[req.params.isbn];
  if (!book) return res.status(404).json({ message: "Not found" });
  res.json(book);
});

// Task 3: Get all books by Author
router.get("/books/author/:author", (req, res) => {
  const author = req.params.author.toLowerCase();
  const result = Object.fromEntries(
    Object.entries(books).filter(([, b]) => b.author.toLowerCase() === author)
  );
  res.json(result);
});

// Task 4: Get all books by Title
router.get("/books/title/:title", (req, res) => {
  const title = req.params.title.toLowerCase();
  const result = Object.fromEntries(
    Object.entries(books).filter(([, b]) =>
      b.title.toLowerCase().includes(title)
    )
  );
  res.json(result);
});

// Task 5: Get book Review by ISBN
router.get("/books/review/:isbn", (req, res) => {
  const book = books[req.params.isbn];
  if (!book) return res.status(404).json({ message: "Not found" });
  res.json(book.reviews || {});
});

module.exports = router;
