require("dotenv").config();

const { Worker } = require("bullmq");
const connection = require("../config/redis");
const connectDB = require("../config/db");

const processImport = require("../processor/dataImportProcessor");

// connect to MongoDB
connectDB();

console.log("Worker started...");

const worker = new Worker(
  "data-import-queue",
  async (job) => {
    console.log("Processing job:", job.id);

    try {
      const result = await processImport(job.data.filePath);

      console.log("Import completed:", result);

      return result;
    } catch (error) {
      console.error("Worker error:", error);

      throw error;
    }
  },
  { connection },
);
