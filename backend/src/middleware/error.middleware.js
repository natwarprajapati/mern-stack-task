export const notFound = (req, res) => {
  res
    .status(404)
    .json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
};

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, _req, res, _next) => {
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Malformed JSON request body" });
  }

  // Mongo duplicate key (unique email / mobile)
  if (err && err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || "field";
    return res
      .status(409)
      .json({ message: `A record with this ${field} already exists` });
  }

  if (err && err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }

  if (err && err.name === "CastError") {
    return res.status(400).json({ message: "Invalid identifier format" });
  }

  const status = err.status || 500;
  if (status === 500) {
    console.error("[error]", err);
  }

  res.status(status).json({
    message: status === 500 ? "Internal server error" : err.message,
  });
};
