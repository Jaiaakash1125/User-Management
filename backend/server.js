require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection with better error handling
const connectDB = async () => {
  try {
    console.log("🔄 Connecting to MongoDB Atlas...");
    console.log("URI:", process.env.MONGO_URI.substring(0, 50) + "...");
    
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });
    console.log("✓ MongoDB Connected Successfully");
  } catch (err) {
    console.error("✗ MongoDB Connection Error:", err.message);
    if (err.message.includes("querySrv")) {
      console.error("\n⚠️  DNS/Network Issue:");
      console.error("   - Check your internet connection");
      console.error("   - Try restarting your computer");
      console.error("   - IP whitelist may need 2-3 minutes to activate");
      console.error("   - Check MongoDB Atlas Network Access tab\n");
    }
    console.error("Details:", err);
    // Continue running server even if MongoDB fails (for testing API structure)
    console.log("\n⚠️  Server will run without MongoDB connection");
  }
};

connectDB();

app.use("/api/users",
require("./routes/userRoutes"));

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "Server is running", mongodb: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected" });
});

app.listen(process.env.PORT, () => {

  console.log(
    `✓ Server running on port ${process.env.PORT}`
  );

});