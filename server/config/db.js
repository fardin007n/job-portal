import mongoose from "mongoose";

// Function to connect the MongoDB database.
let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    return mongoose.connection;
  }

  const mongoUri = process.env.MONGODB_URI?.trim();

  if (!mongoUri) {
    throw new Error("MONGODB_URI is missing in .env");
  }

  await mongoose.connect(mongoUri, {
    dbName: "job-portal",
    connectTimeoutMS: 5000,
    serverSelectionTimeoutMS: 5000,
  });

  isConnected = true;
  console.log("Database connected");
  return mongoose.connection;
};

export default connectDB;
