import mongoose from "mongoose";
import dns from "node:dns";
import { Resolver } from "node:dns/promises";

// Function to connect the MongoDB database.
let isConnected = false;
let connectionPromise = null;
const normalizeEnvValue = (value) =>
  value?.trim().replace(/^"(.*)"$/, "$1").replace(/^'(.*)'$/, "$1");
const fallbackDnsServers = ["8.8.8.8", "1.1.1.1"];

const resolveDnsRecord = async (hostname, type) => {
  try {
    if (type === "SRV") {
      return await dns.promises.resolveSrv(hostname);
    }

    if (type === "TXT") {
      return await dns.promises.resolveTxt(hostname);
    }
  } catch (primaryError) {
    const resolver = new Resolver();
    resolver.setServers(fallbackDnsServers);

    if (type === "SRV") {
      return await resolver.resolveSrv(hostname);
    }

    if (type === "TXT") {
      return await resolver.resolveTxt(hostname);
    }

    throw primaryError;
  }

  return [];
};

const buildMongoUriFromSrv = async (mongoUri) => {
  const parsedUri = new URL(mongoUri);

  if (parsedUri.protocol !== "mongodb+srv:") {
    return mongoUri;
  }

  const srvRecords = await resolveDnsRecord(
    `_mongodb._tcp.${parsedUri.hostname}`,
    "SRV"
  );

  if (!srvRecords.length) {
    throw new Error("No SRV records found for the MongoDB cluster");
  }

  const txtRecords = await resolveDnsRecord(parsedUri.hostname, "TXT").catch(
    () => []
  );

  const params = new URLSearchParams(parsedUri.search);

  txtRecords
    .flat()
    .join("")
    .split("&")
    .filter(Boolean)
    .forEach((entry) => {
      const [key, value = ""] = entry.split("=");

      if (!params.has(key)) {
        params.set(key, value);
      }
    });

  if (!params.has("tls") && !params.has("ssl")) {
    params.set("tls", "true");
  }

  const hosts = srvRecords.map((record) => `${record.name}:${record.port}`).join(",");
  const credentials = parsedUri.username
    ? `${parsedUri.username}${
        parsedUri.password ? `:${parsedUri.password}` : ""
      }@`
    : "";
  const pathname = parsedUri.pathname === "/" ? "" : parsedUri.pathname;
  const queryString = params.toString();

  return `mongodb://${credentials}${hosts}${pathname}${
    queryString ? `?${queryString}` : ""
  }`;
};

const createConnection = async (mongoUri) => {
  return mongoose
    .connect(mongoUri, {
      dbName: "job-portal",
      connectTimeoutMS: 5000,
      serverSelectionTimeoutMS: 5000,
    })
    .then(() => {
      isConnected = true;
      console.log(`Database connected: ${mongoose.connection.host}`);
      return mongoose.connection;
    });
};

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

  connectionPromise = createConnection(mongoUri)
    .catch(async (error) => {
      if (
        mongoUri.startsWith("mongodb+srv://") &&
        /querySrv|ENOTFOUND|ESERVFAIL/i.test(error.message)
      ) {
        const standardUri = await buildMongoUriFromSrv(mongoUri);
        return createConnection(standardUri);
      }

      throw error;
    })
    .catch((error) => {
      connectionPromise = null;
      isConnected = false;
      throw new Error(`MongoDB connection failed: ${error.message}`);
    });

  return connectionPromise;
};

export default connectDB;
