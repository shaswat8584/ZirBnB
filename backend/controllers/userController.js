const User = require("../models/user");

const pickUser = (user) => ({
  _id: user._id,
  username: user.username,
  email: user.email,
});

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
        user: pickUser(registeredUser),
      });
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

module.exports.login = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome back!",
    user: pickUser(req.user),
  });
};

module.exports.me = (req, res) => {
  res.status(200).json({
    success: true,
    user: req.isAuthenticated() ? pickUser(req.user) : null,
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
