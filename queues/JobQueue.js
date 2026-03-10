const { Queue } = require("bullmq");
const connection = require("../config/redis");

const JobQueue = new Queue("data-import-queue", {
  connection,
});

module.exports = JobQueue;
