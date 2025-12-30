// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");

exports.auth = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.redirect("/login");

  try {
    req.user = jwt.verify(token, "SECRETKEY");
    next();
  } catch {
    res.redirect("/login");
  }
};

exports.adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") return res.send("Access Denied");
  next();
};
