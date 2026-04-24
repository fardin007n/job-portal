import express from "express";
import { requireAuth } from "@clerk/express";
import upload from "../config/multer.js";
import {
  applyForJob,
  getUserData,
  getUserJobApplications,
  updateUserResume,
} from "../controllers/userController.js";

const router = express.Router();

// get user data
router.get("/user", requireAuth(), getUserData);

// apply for a job
router.post("/apply", requireAuth(), applyForJob);

// get applied jobs data
router.get("/applications", requireAuth(), getUserJobApplications);

// update user profile (resume)
router.post(
  "/update-resume",
  requireAuth(),
  upload.single("resume"),
  updateUserResume
);

export default router;
