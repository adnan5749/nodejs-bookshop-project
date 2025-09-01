const axios = require("axios");

const BASE_URL = process.env.BASE_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: BASE_URL,
});

function setToken(token) {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
}

function getAllBooks() {
  return api.get("/books");
}

function getBookByISBN(isbn) {
  return api.get(`/books/isbn/${encodeURIComponent(isbn)}`);
}

function getBooksByAuthor(author) {
  return api.get(`/books/author/${encodeURIComponent(author)}`);
}

function getBooksByTitle(title) {
  return api.get(`/books/title/${encodeURIComponent(title)}`);
}

function getBookReview(isbn) {
  return api.get(`/books/review/${encodeURIComponent(isbn)}`);
}

function register(username, password) {
  return api.post("/register", { username, password });
}

function login(username, password) {
  return api.post("/login", { username, password }).then((res) => {
    const token = res.data?.token;
    if (token) setToken(token);
    return res.data;
  });
}

function addOrUpdateReview(isbn, reviewText) {
  return api.post(`/auth/review/${encodeURIComponent(isbn)}`, {
    review: reviewText,
  });
}

function deleteOwnReview(isbn) {
  return api.delete(`/auth/review/${encodeURIComponent(isbn)}`);
}

function pretty(obj) {
  return JSON.stringify(obj, null, 2);
}

module.exports = {
  api,
  setToken,
  getAllBooks,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle,
  getBookReview,
  register,
  login,
  addOrUpdateReview,
  deleteOwnReview,
  pretty,
};
