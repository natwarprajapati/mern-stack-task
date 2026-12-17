import mongoose from "mongoose";
import { HttpError } from "../utils/HttpError.js";

export const validateBody = (schema) => (req, _res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const message = result.error.issues
      .map((issue) => `${issue.path.join(".") || "body"}: ${issue.message}`)
      .join(", ");
    return next(new HttpError(400, message));
  }
  req.body = result.data;
  next();
};

export const validateObjectId =
  (paramName = "id") =>
  (req, _res, next) => {
    if (!mongoose.isValidObjectId(req.params[paramName])) {
      return next(new HttpError(400, "Invalid id"));
    }
    next();
  };
