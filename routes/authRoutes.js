// routes/authRoutes.js
const router = require("express").Router();
const { register, login, logout } = require("../controllers/authController");

router.get("/login", (req, res) => res.render("login"));
router.get("/register", (req, res) => res.render("register"));

router.post("/login", login);
router.post("/register", register);
router.get("/logout", logout);

module.exports = router;
