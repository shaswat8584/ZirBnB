const User = require("../models/user");

module.exports.renderRegisterForm = (req, res) => {
  res.status(200).json({ message: "Registration endpoint" });
};

module.exports.createUser = async (req, res, next) => {
  try {
    const { email, username, password } = req.body;
    const newuser = new User({ email, username });
    const registeredUser = await User.register(newuser, password);

    req.login(registeredUser, (err) => {
      if (err) return next(err);
      res.status(201).json({
        success: true,
        message: "Welcome to ZirBnB!",
        user: {
          _id: registeredUser._id,
          username: registeredUser.username,
          email: registeredUser.email,
        },
      });
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

module.exports.renderLoginForm = (req, res) => {
  res.status(200).json({ message: "Login endpoint" });
};

module.exports.login = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome back!",
    user: {
      _id: req.user._id,
      username: req.user.username,
      email: req.user.email,
    },
  });
};

module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.status(200).json({
      success: true,
      message: "Logged you out successfully!",
    });
  });
};
