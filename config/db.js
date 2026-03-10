require("dotenv").config();
const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB atlas Connected");
  } catch (error) {
    console.error("DB connection failed", err);
  }
}
module.exports = connectDB;
