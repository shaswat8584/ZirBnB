require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const { data } = require("./data.js");

const MONGO_URL = process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/zirBnB";

async function main() {
  await mongoose.connect(MONGO_URL);
  console.log("Connected to MongoDB");
}

main()
  .then(async () => {
    await Listing.deleteMany({});
    await Listing.insertMany(data);

    console.log("Database seeded successfully");

    await mongoose.connection.close();
  })
  .catch((err) => {
    console.log(err);
  });
