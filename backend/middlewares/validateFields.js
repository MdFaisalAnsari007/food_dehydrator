/**
 * Validates that required fields exist in req.body.
 * Usage: router.post("/", validateFields(["name", "price"]), controller)
 */
export const validateFields = (fields) => (req, res, next) => {
  const missing = fields.filter(
    (f) =>
      req.body[f] === undefined ||
      req.body[f] === null ||
      (typeof req.body[f] === "string" && req.body[f].trim() === "")
  );

  if (missing.length > 0) {
    res.status(400);
    throw new Error(`Missing required fields: ${missing.join(", ")}`);
  }

  next();
};
