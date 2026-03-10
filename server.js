require("dotenv").config();

const express = require("express");
const multer = require("multer");

const connectDB = require("./config/db");
const jobQueue = require("./queues/JobQueue");

connectDB();

const upload = multer({ dest: "uploads/" });

const app = express();

app.post("/upload", upload.single("file"), async (req, res) => {
  const filePath = req.file.path;

  const job = await jobQueue.add("import-job", {
    filePath,
  });

  res.json({
    message: "CSV uploaded and job created",
    jobId: job.id,
  });
});

app.listen(process.env.PORT, () => {
  console.log("Server running on port", process.env.PORT);
});
