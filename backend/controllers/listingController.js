const Listing = require("../models/listing.js");

// Get all listings
module.exports.index = async (req, res) => {
  const listings = await Listing.find({});
  res.status(200).json(listings);
};

// Render new form endpoint (API info)
module.exports.renderNewForm = (req, res) => {
  res.status(200).json({ message: "New listing endpoint" });
};

// Create a new listing
module.exports.createListing = async (req, res) => {
  const listingData = req.body.listing || req.body;
  const listing = new Listing(listingData);
  listing.owner = req.user ? req.user._id : undefined;

  if (req.file) {
    listing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
  }

  await listing.save();
  res.status(201).json({
    success: true,
    message: "Listing created successfully!",
    listing,
  });
};

// Get single listing details
module.exports.showListing = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: { path: "author", select: "username email" },
    })
    .populate("owner", "username email");

  if (!listing) {
    return res.status(404).json({
      success: false,
      message: "Listing not found!",
    });
  }

  res.status(200).json(listing);
};

// Get listing data for edit
module.exports.renderEditForm = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);

  if (!listing) {
    return res.status(404).json({
      success: false,
      message: "Listing not found!",
    });
  }

  res.status(200).json(listing);
};

// Update a listing
module.exports.updateListing = async (req, res) => {
  const { id } = req.params;
  const listingData = req.body.listing || req.body;

  const listing = await Listing.findByIdAndUpdate(id, listingData, {
    new: true,
    runValidators: true,
  });

  if (!listing) {
    return res.status(404).json({
      success: false,
      message: "Listing not found!",
    });
  }

  if (req.file) {
    listing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
    await listing.save();
  }

  res.status(200).json({
    success: true,
    message: "Listing updated successfully!",
    listing,
  });
};

// Delete a listing
module.exports.deleteListing = async (req, res) => {
  const { id } = req.params;
  const deletedListing = await Listing.findByIdAndDelete(id);

  if (!deletedListing) {
    return res.status(404).json({
      success: false,
      message: "Listing not found!",
    });
  }

  res.status(200).json({
    success: true,
    message: "Listing deleted successfully!",
  });
};
