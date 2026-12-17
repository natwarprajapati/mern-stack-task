import { ROLES } from "../constants/roles.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { clearAuthCookie, setAuthCookie } from "../utils/authCookie.js";
import {
  loginAdmin,
  requestAdminResetOtp,
  resetAdminPassword,
} from "../services/adminAuth.service.js";

export const login = asyncHandler(async (req, res) => {
  const { token, admin } = await loginAdmin(req.body);
  setAuthCookie(res, ROLES.ADMIN, token);
  res.json({ admin });
});

export const logout = asyncHandler(async (_req, res) => {
  clearAuthCookie(res, ROLES.ADMIN);
  res.json({ message: "Logged out successfully" });
});

export const getProfile = asyncHandler(async (req, res) => {
  res.json({ admin: req.account });
});

export const requestResetOtp = asyncHandler(async (req, res) => {
  const result = await requestAdminResetOtp(req.body);
  res.json(result);
});

export const resetPassword = asyncHandler(async (req, res) => {
  const result = await resetAdminPassword(req.body);
  clearAuthCookie(res, ROLES.ADMIN);
  res.json(result);
});
