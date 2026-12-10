const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local");

const ExpressError = require("./utils/ExpressError.js");
const listingRoutes = require("./routes/listingRoutes.js");
const reviewRoutes = require("./routes/reviewRoutes.js");
const userRoutes = require("./routes/userRoutes.js");
const User = require("./models/user.js");

const cors = require("cors");

const app = express();

const PORT = process.env.PORT || 3000;
const MongoURI = process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/zirBnB";

//CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const isProduction = process.env.NODE_ENV === "production";

// Trust proxy in production (Render terminates TLS at load balancer)
if (isProduction) {
  if (!process.env.SESSION_SECRET) {
    throw new Error("SESSION_SECRET must be set in production");
  }
  app.set("trust proxy", 1);
}

// Session (shortcut: in-memory store loses logins on restart; swap to connect-mongo when scaling past one process)
app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-secret-change-me",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  }),
);

// Passport
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Routes
app.use("/api/listings", listingRoutes);
app.use("/api/listings/:id/reviews", reviewRoutes);
app.use("/api/auth", userRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "ZirBnB API is running",
  });
});

// 404 handler
app.all(/.*/, (req, res, next) => {
  next(new ExpressError(404, "Route not found"));
});

// Error handler
app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something went wrong" } = err;
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID";
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
});

// MongoDB connection only when run directly (allows importing app in tests)
if (require.main === module) {
  mongoose
    .connect(MongoURI)
    .then(() => {
      console.log("MongoDB connected");

      app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error("MongoDB connection failed:", err);
    });
}

module.exports = app;
