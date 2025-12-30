// models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: String,
  password: String,
  role: { type: String, default: "user" },
  articles: [{ type: mongoose.Schema.Types.ObjectId, ref: "Article" }]
});

module.exports = mongoose.model("User", userSchema);
