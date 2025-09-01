// routes/auth.js
const express = require("express");
const jwt = require("jsonwebtoken");
const { verifyToken, SECRET } = require("../middleware/auth");
const books = require("../data/booksdb");

const router = express.Router();
const users = [];

router.post("/register", (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password)
    return res.status(400).json({ message: "username & password required" });
  if (users.find((u) => u.username === username))
    return res.status(409).json({ message: "User exists" });
  users.push({ username, password });
  return res.status(201).json({ message: "Registered" });
});

// Task 7: Login (returns JWT)
router.post("/login", (req, res) => {
  const { username, password } = req.body || {};
  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  const token = jwt.sign({ username }, SECRET, { expiresIn: "2h" });
  res.json({ token });
});

// Task 8: Add/Modify a review (Authenticated)
router.put("/review/:isbn", verifyToken, (req, res) => {
  const { isbn } = req.params;
  const { review } = req.body || {};
  const book = books[isbn];
  if (!book) return res.status(404).json({ message: "Book not found" });
  if (!review) return res.status(400).json({ message: "review text required" });

  book.reviews = book.reviews || {};
  book.reviews[req.user.username] = review;
  res.json({ message: "Review added/updated", reviews: book.reviews });
});

// Task 9: Delete own review (Authenticated)
router.delete("/review/:isbn", verifyToken, (req, res) => {
  const { isbn } = req.params;
  const book = books[isbn];
  if (!book) return res.status(404).json({ message: "Book not found" });
  if (book.reviews && book.reviews[req.user.username]) {
    delete book.reviews[req.user.username];
    return res.json({ message: "Review deleted", reviews: book.reviews });
  }
  return res.status(404).json({ message: "No review by this user" });
});

module.exports = router;
