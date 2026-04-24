import Company from "../models/Company.js";
import Job from "../models/Job.js";
import JobApplication from "../models/JobApplication.js";
import bcrypt from "bcrypt";
import { v2 as cloudinary } from "cloudinary";
import generateToken from "../utils/generateToken.js";

// register a new company
export const registerCompany = async (req, res) => {
  const { name, email, password } = req.body;
  const imageFile = req.file;

  if (!name || !email || !password || !imageFile) {
    return res.json({ success: false, message: "Missing Details" });
  }

  try {
    const companyExists = await Company.findOne({ email });

    if (companyExists) {
      return res.json({
        success: false,
        message: "Company already registered",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);
    const imageUpload = await cloudinary.uploader.upload(imageFile.path);

    const company = await Company.create({
      name,
      email,
      password: hashPassword,
      image: imageUpload.secure_url,
    });

    return res.json({
      success: true,
      company: {
        id: company._id,
        name: company.name,
        email: company.email,
        image: company.image,
      },
      token: generateToken(company._id),
    });
  } catch (error) {
    console.error("Cloudinary/Register error:", {
      message: error.message,
      http_code: error.http_code,
      name: error.name,
    });

    return res.json({
      success: false,
      message: error.message,
      http_code: error.http_code || null,
    });
  }
};

// login company
export const loginCompany = async (req, res) => {
  const { email, password } = req.body;

  try {
    const company = await Company.findOne({ email });

    if (!company) {
      return res.json({ success: false, message: "Invalid email or password" });
    }

    const isPasswordMatch = await bcrypt.compare(password, company.password);

    if (isPasswordMatch) {
      return res.json({
        success: true,
        company: {
          id: company._id,
          name: company.name,
          email: company.email,
          image: company.image,
        },
        token: generateToken(company._id),
      });
    }

    return res.json({ success: false, message: "Invalid email or password" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// get company data
export const getCompanyData = async (req, res) => {
  try {
    const company = req.company;

    return res.json({ success: true, company });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// post a new job
export const postJob = async (req, res) => {
  const { title, description, location, salary, level, category } = req.body;
  const companyId = req.company._id;

  try {
    const newJob = new Job({
      title,
      description,
      location,
      salary,
      companyId,
      date: Date.now(),
      level,
      category,
    });

    await newJob.save();

    return res.json({ success: true, job: newJob });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// get company job applicants
export const getCompanyJobApplicants = async (req, res) => {
  try {
    const companyId = req.company._id;

    const applications = await JobApplication.find({ companyId })
      .populate("userId", "name image resume")
      .populate("jobId", "title location category level salary")
      .sort({ date: -1 });

    return res.json({ success: true, applications });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// get company posted jobs
export const getCompanyPostedJobs = async (req, res) => {
  try {
    const companyId = req.company._id;
    const jobs = await Job.find({ companyId });

    const jobsData = await Promise.all(
      jobs.map(async (job) => {
        const applicants = await JobApplication.countDocuments({ jobId: job._id });
        return { ...job.toObject(), applicants };
      })
    );

    return res.json({ success: true, jobsData });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// change job application status
export const changeJobApplicationStatus = async (req, res) => {
  try {
    const { id, status } = req.body;
    const companyId = req.company._id;

    const application = await JobApplication.findOne({ _id: id, companyId });

    if (!application) {
      return res.json({ success: false, message: "Application not found" });
    }

    application.status = status;
    await application.save();

    return res.json({ success: true, message: "Status Changed" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// change job visibility
export const changeVisibility = async (req, res) => {
  try {
    const { id } = req.body;
    const companyId = req.company._id;
    const job = await Job.findById(id);

    if (!job) {
      return res.json({ success: false, message: "Job not found" });
    }

    if (companyId.toString() !== job.companyId.toString()) {
      return res.json({ success: false, message: "Unauthorized action" });
    }

    job.visible = !job.visible;
    await job.save();

    return res.json({ success: true, message: "Visibility updated", job });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
