import mongoose from "mongoose";

// Function to connect the MongoDB database.
let isConnected = false;
let connectionPromise = null;
const normalizeEnvValue = (value) =>
  value?.trim().replace(/^"(.*)"$/, "$1").replace(/^'(.*)'$/, "$1");

const connectDB = async () => {
  if (isConnected) {
    return mongoose.connection;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  const mongoUri = normalizeEnvValue(process.env.MONGODB_URI);

  if (!mongoUri) {
    throw new Error("MONGODB_URI is missing in .env");
  }

  if (!/^mongodb(\+srv)?:\/\//.test(mongoUri)) {
    throw new Error("MONGODB_URI must start with mongodb:// or mongodb+srv://");
  }

  connectionPromise = mongoose
    .connect(mongoUri, {
      dbName: "job-portal",
      connectTimeoutMS: 5000,
      serverSelectionTimeoutMS: 5000,
    })
    .then(() => {
      isConnected = true;
      console.log(`Database connected: ${mongoose.connection.host}`);
      return mongoose.connection;
    })
    .catch((error) => {
      connectionPromise = null;
      isConnected = false;
      throw new Error(`MongoDB connection failed: ${error.message}`);
    });

  return connectionPromise;
};

export default connectDB;
