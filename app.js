// app.js
const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");

const app = express();
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/blogDB");

app.use("/", require("./routes/authRoutes"));
app.use("/articles", require("./routes/articleRoutes"));

app.listen(3000, () => console.log("Server running on port 3000"));
