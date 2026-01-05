const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || "mongodb+srv://jadaunmohit0:Mohitjadaun@pms-cgcu.gkrai7w.mongodb.net/PMS-CGC-U?retryWrites=true&w=majority&appName=PMS-CGCU";
    console.log("Mongo URI:", mongoURI); // Debug log
    await mongoose.connect(mongoURI, {
      dbName: "PMS-CGC-U",
      retryWrites: true,
      w: "majority",
    });
    console.log("✅ Connected to MongoDB");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;