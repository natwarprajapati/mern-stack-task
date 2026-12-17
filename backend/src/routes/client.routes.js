import { Router } from "express";
import { clientAuth } from "../middleware/auth.middleware.js";
import { loginLimiter } from "../middleware/rateLimit.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { loginSchema } from "../validators/auth.validator.js";
import {
  getProfile,
  login,
  logout,
} from "../controllers/clientAuth.controller.js";

export const clientRoutes = Router();

clientRoutes.post(
  "/auth/login",
  loginLimiter,
  validateBody(loginSchema),
  login,
);
clientRoutes.post("/auth/logout", logout);
clientRoutes.get("/auth/profile", clientAuth, getProfile);
