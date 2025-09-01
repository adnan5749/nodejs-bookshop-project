const {
  getAllBooks,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle,
  pretty,
  setToken,
} = require("./client");

if (process.env.TOKEN) {
  setToken(process.env.TOKEN);
}

function getAllBooksWithCallback(callback) {
  getAllBooks()
    .then((res) => callback(null, res.data))
    .catch((err) => callback(err));
}

function getByIsbnWithPromises(isbn) {
  return getBookByISBN(isbn)
    .then((res) => {
      console.log(`\nTask 11 — Book with ISBN ${isbn}:`);
      console.log(pretty(res.data));
    })
    .catch((err) => {
      console.error("Task 11 Error:", err.message);
    });
}

async function getByAuthorAsync(author) {
  try {
    const res = await getBooksByAuthor(author);
    console.log(`\nTask 12 — Books by Author "${author}":`);
    console.log(pretty(res.data));
  } catch (err) {
    console.error("Task 12 Error:", err.message);
  }
}

async function getByTitleAsync(title) {
  try {
    const res = await getBooksByTitle(title);
    console.log(`\nTask 13 — Books with Title containing "${title}":`);
    console.log(pretty(res.data));
  } catch (err) {
    console.error("Task 13 Error:", err.message);
  }
}

function runTasks() {
  getAllBooksWithCallback((err, data) => {
    if (err) {
      console.error("Task 10 Error:", err.message);
    } else {
      console.log("Task 10 — All Books (via Callback):");
      console.log(pretty(data));
    }

    getByIsbnWithPromises("9780131103627")
      .then(() => getByAuthorAsync("Robert C. Martin"))
      .then(() => getByTitleAsync("Pragmatic"))
      .catch((e) => {
        console.error("Run chain error:", e.message);
      });
  });
}

if (require.main === module) {
  runTasks();
}

module.exports = {
  runTasks,
  getAllBooksWithCallback,
  getByIsbnWithPromises,
  getByAuthorAsync,
  getByTitleAsync,
};
