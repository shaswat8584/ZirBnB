const express = require("express");
const router = express.Router();
const passport = require("passport");
const wrapAsync = require("../utils/wrapAsync.js");
const userController = require("../controllers/userController.js");

router.post("/signup", wrapAsync(userController.createUser));

router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: info?.message || "Invalid username or password",
      });
    }
    req.login(user, (loginErr) => {
      if (loginErr) return next(loginErr);
      return userController.login(req, res);
    });
  })(req, res, next);
});

router.get("/me", userController.me);
router.get("/logout", userController.logout);

module.exports = router;
