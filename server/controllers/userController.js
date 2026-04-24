import { v2 as cloudinary } from "cloudinary";
import Job from "../models/Job.js";
import JobApplication from "../models/JobApplication.js";
import User from "../models/User.js";

const getAuthData = (req) => {
  if (typeof req.auth === "function") {
    return req.auth();
  }

  return req.auth || {};
};

const buildUserFromAuth = (auth) => {
  const claims = auth?.sessionClaims || {};
  const firstName = claims.first_name || "";
  const lastName = claims.last_name || "";

  return {
    _id: auth.userId,
    name:
      `${firstName} ${lastName}`.trim() ||
      claims.name ||
      claims.username ||
      "Clerk User",
    email:
      claims.email ||
      claims.email_address ||
      claims.primary_email_address ||
      `${auth.userId}@clerk.local`,
    image: claims.image_url || claims.picture || "",
    resume: "",
  };
};

const ensureUserRecord = async (auth) => {
  const userId = auth?.userId;

  let user = await User.findById(userId);

  if (!user) {
    user = await User.findByIdAndUpdate(userId, buildUserFromAuth(auth), {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }

  return user;
};

// get user data
export const getUserData = async (req, res) => {
  const auth = getAuthData(req);

  try {
    const user = await ensureUserRecord(auth);

    if (!user) {
      return res.json({ success: false, message: "User Not Found" });
    }

    return res.json({ success: true, user });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// apply for a job
export const applyForJob = async (req, res) => {
  const { jobId } = req.body;
  const auth = getAuthData(req);
  const userId = auth.userId;

  try {
    await ensureUserRecord(auth);

    const isAlreadyApplied = await JobApplication.findOne({ jobId, userId });

    if (isAlreadyApplied) {
      return res.json({ success: false, message: "Already Applied" });
    }

    const jobData = await Job.findById(jobId);

    if (!jobData) {
      return res.json({ success: false, message: "Job Not Found" });
    }

    await JobApplication.create({
      companyId: jobData.companyId,
      userId,
      jobId,
      date: Date.now(),
    });

    return res.json({ success: true, message: "Applied Successfully" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// get user applied applications
export const getUserJobApplications = async (req, res) => {
  const auth = getAuthData(req);
  const userId = auth.userId;

  try {
    await ensureUserRecord(auth);

    const applications = await JobApplication.find({ userId })
      .populate({
        path: "companyId",
        select: "name email image",
      })
      .populate({
        path: "jobId",
        select: "title location level category salary date description",
      })
      .sort({ date: -1 });

    return res.json({ success: true, applications });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// update user profile resume
export const updateUserResume = async (req, res) => {
  const auth = getAuthData(req);
  const userId = auth.userId;
  const resumeFile = req.file;

  if (!resumeFile) {
    return res.json({ success: false, message: "Resume file is required" });
  }

  try {
    await ensureUserRecord(auth);

    const resumeUpload = await cloudinary.uploader.upload(resumeFile.path, {
      resource_type: "raw",
    });

    const user = await User.findByIdAndUpdate(
      userId,
      { resume: resumeUpload.secure_url },
      { new: true }
    );

    if (!user) {
      return res.json({ success: false, message: "User Not Found" });
    }

    return res.json({
      success: true,
      message: "Resume Updated",
      user,
    });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
