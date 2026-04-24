import express from "express";
import cors from "cors";
import "dotenv/config";
import "./config/instrument.js";
import connectDB from "./config/db.js";
import * as Sentry from "@sentry/node";
import { clerkWbhooks } from "./controllers/webhooks.js";
import companyRoutes from './routes/companyRoutes.js'
import connectCloudinary from "./config/cloudinary.js";
import jobRoutes from './routes/JobRoutes.js'
import userRoutes from './routes/userRoutes.js'
import {clerkMiddleware} from '@clerk/express'


const app = express();

await connectCloudinary()

// middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.post("/webhooks", express.raw({ type: "application/json" }), clerkWbhooks);
app.use('/api/company', companyRoutes)
app.use(async (req, res, next) => {
  if (!process.env.VERCEL) {
    return next();
  }

  try {
    await connectDB();
    next();
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: "Database connection failed" });
  }
})
app.use(clerkMiddleware())

// Routes
app.get("/", (req, res) => {
  res.send("API Working");
});
app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});
app.use('/api/jobs', jobRoutes)
app.use('/api/users', userRoutes)

Sentry.setupExpressErrorHandler(app);

const startServer = async () => {
  try {
    await connectDB();

    if (!process.env.VERCEL) {
      const PORT = process.env.PORT || 5000;
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
    }
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

if (!process.env.VERCEL) {
  startServer();
}

export default app;
