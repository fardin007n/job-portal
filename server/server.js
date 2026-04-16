import express from "express";
import cors from 'cors'
import 'dotenv/config'
import './config/instrument.js';
import connectDB from "./config/db.js";
import * as Sentry from "@sentry/node";
import { clerkWbhooks } from "./controllers/webhooks.js";

const app = express();

// middleware
app.use(cors());
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database connection failed:", error.message);
    res.status(500).json({ success: false, message: "Database connection failed" });
  }
});
app.post("/webhooks", express.raw({ type: "application/json" }), clerkWbhooks);
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("API Working");
});
app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});

Sentry.setupExpressErrorHandler(app);

if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;
