import { ROLES } from "../constants/roles.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { clearAuthCookie, setAuthCookie } from "../utils/authCookie.js";
import { loginClient } from "../services/clientAuth.service.js";

export const login = asyncHandler(async (req, res) => {
  const { token, user } = await loginClient(req.body);
  setAuthCookie(res, ROLES.USER, token);
  res.json({ user });
});

export const logout = asyncHandler(async (_req, res) => {
  clearAuthCookie(res, ROLES.USER);
  res.json({ message: "Logged out successfully" });
});

export const getProfile = asyncHandler(async (req, res) => {
  res.json({ user: req.account });
});
