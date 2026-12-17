import { Router } from "express";
import { adminAuth } from "../middleware/auth.middleware.js";
import { loginLimiter } from "../middleware/rateLimit.middleware.js";
import {
  validateBody,
  validateObjectId,
} from "../middleware/validate.middleware.js";
import {
  loginSchema,
  requestAdminOtpSchema,
  resetAdminPasswordSchema,
} from "../validators/auth.validator.js";
import {
  addAmountSchema,
  createUserSchema,
  updateUserSchema,
} from "../validators/user.validator.js";
import {
  getProfile,
  login,
  logout,
  requestResetOtp,
  resetPassword,
} from "../controllers/adminAuth.controller.js";
import {
  addAmount,
  create,
  list,
  remove,
  update,
} from "../controllers/adminUsers.controller.js";

export const adminRoutes = Router();

// Auth routes
adminRoutes.post("/auth/login", loginLimiter, validateBody(loginSchema), login);
adminRoutes.post("/auth/logout", logout);
adminRoutes.post(
  "/auth/reset-password/request-otp",
  loginLimiter,
  validateBody(requestAdminOtpSchema),
  requestResetOtp,
);
adminRoutes.post(
  "/auth/reset-password",
  loginLimiter,
  validateBody(resetAdminPasswordSchema),
  resetPassword,
);
adminRoutes.get("/auth/profile", adminAuth, getProfile);

// User management routes (admin only)
adminRoutes.use("/users", adminAuth);
adminRoutes.get("/users", list);
adminRoutes.post("/users", validateBody(createUserSchema), create);
adminRoutes.put(
  "/users/:id",
  validateObjectId(),
  validateBody(updateUserSchema),
  update,
);
adminRoutes.delete("/users/:id", validateObjectId(), remove);
adminRoutes.patch(
  "/users/:id/add-amount",
  validateObjectId(),
  validateBody(addAmountSchema),
  addAmount,
);
