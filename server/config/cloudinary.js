import { v2 as cloudinary } from "cloudinary";

const normalizeEnvValue = (value) =>
  value?.trim().replace(/^"(.*)"$/, "$1").replace(/^'(.*)'$/, "$1");

const connectCloudinary = async () => {
  const cloudName = normalizeEnvValue(process.env.CLOUDINARY_NAME);
  const apiKey = normalizeEnvValue(process.env.CLOUDINARY_API_KEY);
  const apiSecret = normalizeEnvValue(process.env.CLOUDINARY_SECRET_KEY);

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      "Cloudinary credentials are missing in .env."
    );
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
  });
};

export default connectCloudinary;
