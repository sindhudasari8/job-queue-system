const parseCSV = require("../services/csvParser");
const validateRecord = require("../services/validationService");

const Product = require("../models/productModel");
const ErrorRecord = require("../models/errorModel");

async function processImport(filePath) {
  const records = await parseCSV(filePath);

  const validRecords = [];
  const invalidRecords = [];

  for (const record of records) {
    const errors = validateRecord(record);

    const existing = await Product.findOne({
      productId: record.productId,
    });

    if (existing) errors.push("productId already exists");

    if (errors.length === 0) validRecords.push(record);
    else invalidRecords.push({ record, errors });
  }

  if (validRecords.length) await Product.insertMany(validRecords);

  if (invalidRecords.length) await ErrorRecord.insertMany(invalidRecords);

  return {
    total: records.length,
    valid: validRecords.length,
    invalid: invalidRecords.length,
  };
}

module.exports = processImport;
