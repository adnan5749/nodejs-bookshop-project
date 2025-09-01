// middleware/auth.js
const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET || "super_secret_change_me";

function verifyToken(req, res, next) {
  const auth = req.header("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ message: "No token provided" });
  try {
    const payload = jwt.verify(token, SECRET);
    req.user = payload; // { username }
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
}

module.exports = { verifyToken, SECRET };
