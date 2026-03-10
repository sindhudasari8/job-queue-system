function validateRecord(record) {
  const errors = [];

  if (!record.productId) errors.push("productId is required");

  if (!record.name) errors.push("name is required");

  if (!record.price) errors.push("price is required");

  if (isNaN(record.price)) errors.push("price must be a number");

  if (Number(record.price) <= 0) errors.push("price must be positive");

  return errors;
}

module.exports = validateRecord;
