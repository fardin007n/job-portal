import mongoose from "mongoose";

// Function to connect the MongoDB database.

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI?.trim();

  if (!mongoUri) {
    throw new Error("MONGODB_URI is missing in .env");
  }

  await mongoose.connect(mongoUri, {
    dbName: "job-portal",
    connectTimeoutMS: 5000,
    serverSelectionTimeoutMS: 5000,
  });

  console.log("Database connected");
};

export default connectDB;
