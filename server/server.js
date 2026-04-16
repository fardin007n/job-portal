import express from "express";
import cors from 'cors'
import 'dotenv/config'
import './config/instrument.js';
import connectDB from "./config/db.js";
import * as Sentry from "@sentry/node";
import { clerkWbhooks } from "./controllers/webhooks.js";

const app = express();
try {
  await connectDB();
} catch (error) {
  console.error("Database connection failed:", error.message);
  process.exit(1);
}

// middleware
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("API Working");
});
app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});

app.post('/webhooks', clerkWbhooks)


// server start
const PORT = process.env.PORT || 5000;

Sentry.setupExpressErrorHandler(app);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
