const Listing = require("./models/listing.js");
const { listingSchema, reviewSchema } = require("./schema.js");
const ExpressError = require("./utils/ExpressError.js");
const Review = require("./models/review.js");

// Middleware to check if the user is logged in
module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({
      success: false,
      message: "You must be logged in to perform this action!",
    });
  }
  next();
};

// Middleware to save redirect URL
module.exports.saveReturnTo = (req, res, next) => {
  if (req.session && req.session.returnTo) {
    res.locals.returnTo = req.session.returnTo;
    delete req.session.returnTo;
  }
  next();
};

// Check if the current user is the owner of the listing
module.exports.isOwner = async (req, res, next) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({
      success: false,
      message: "You must be logged in to perform this action!",
    });
  }
  const listing = await Listing.findById(req.params.id);
  if (!listing) {
    return res.status(404).json({
      success: false,
      message: "Listing not found!",
    });
  }
  if (!listing.owner || !listing.owner.equals(req.user._id)) {
    return res.status(403).json({
      success: false,
      message: "You do not have permission to edit or delete this listing!",
    });
  }
  next();
};

// Validate listing
const validateListing = (req, res, next) => {
  const { error } = listingSchema.validate(req.body);
  if (error) {
    const errMsg = error.details.map((el) => el.message).join(",");
    return next(new ExpressError(400, errMsg));
  }
  next();
};
module.exports.validateListing = validateListing;

// Validate review
const validateReview = (req, res, next) => {
  const { error } = reviewSchema.validate(req.body);
  if (error) {
    const errMsg = error.details.map((el) => el.message).join(",");
    return next(new ExpressError(400, errMsg));
  }
  next();
};
module.exports.validateReview = validateReview;

// Check if the current user is the author of the review
module.exports.isReviewAuthor = async (req, res, next) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({
      success: false,
      message: "You must be logged in to perform this action!",
    });
  }
  const { reviewId } = req.params;
  const review = await Review.findById(reviewId);
  if (!review) {
    return res.status(404).json({
      success: false,
      message: "Review not found!",
    });
  }
  if (!review.author.equals(req.user._id)) {
    return res.status(403).json({
      success: false,
      message: "You do not have permission to delete this review!",
    });
  }
  next();
};
