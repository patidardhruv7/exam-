// controllers/authController.js
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);
  await User.create({ username: req.body.username, password: hashed });
  res.redirect("/login");
};

exports.login = async (req, res) => {
  const user = await User.findOne({ username: req.body.username });
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    return res.send("Invalid credentials");
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    "SECRETKEY",
    { expiresIn: "1h" }
  );

  res.cookie("token", token).redirect("/articles");
};

exports.logout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};
