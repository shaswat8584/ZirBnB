const Review = require("../models/review");
const Listing = require("../models/listing");

module.exports.createReview = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    return res.status(404).json({ success: false, message: "Listing not found!" });
  }

  const reviewData = req.body.review || req.body;
  const review = new Review(reviewData);
  review.author = req.user._id;

  listing.reviews.push(review);
  await review.save();
  try {
    await listing.save();
  } catch (err) {
    await Review.findByIdAndDelete(review._id);
    throw err;
  }

  await review.populate("author", "username email");

  res.status(201).json({
    success: true,
    message: "Review added successfully!",
    review,
  });
};

module.exports.deleteReview = async (req, res) => {
  const { id, reviewId } = req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);

  res.status(200).json({
    success: true,
    message: "Review deleted successfully!",
  });
};
