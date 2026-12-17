import crypto from "crypto";
import bcrypt from "bcryptjs";
import { Admin } from "../models/Admin.model.js";
import { User } from "../models/User.model.js";
import { ROLES } from "../constants/roles.js";
import { HttpError } from "../utils/HttpError.js";
import { signToken } from "../utils/jwtToken.js";

const SALT_ROUNDS = 10;

const getStaticAdminOtp = () =>
  String(process.env.ADMIN_RESET_OTP || "123456").trim();

const verifyStaticOtp = (submittedOtp, expectedOtp) => {
  const a = Buffer.from(String(submittedOtp), "utf8");
  const b = Buffer.from(String(expectedOtp), "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
};

export const loginAdmin = async ({ email, password }) => {
  const admin = await Admin.findOne({ email }).select("+passwordHash");
  if (!admin) {
    const isClientAccount = await User.exists({ email });
    if (isClientAccount) {
      throw new HttpError(
        403,
        "Client user accounts cannot log in to the admin application",
      );
    }
    throw new HttpError(401, "Invalid email or password");
  }

  const isValid = await bcrypt.compare(password, admin.passwordHash);
  if (!isValid) {
    throw new HttpError(401, "Invalid email or password");
  }

  return {
    token: signToken(ROLES.ADMIN, admin._id),
    admin,
  };
};

export const requestAdminResetOtp = async ({ email }) => {
  const admin = await Admin.findOne({ email }).select("_id email");
  if (!admin) {
    throw new HttpError(404, "No admin account found with this email");
  }

  return {
    message: "Enter the verification OTP to continue.",
    email: admin.email,
  };
};

export const resetAdminPassword = async ({ email, otp, newPassword }) => {
  const admin = await Admin.findOne({ email }).select("+passwordHash");
  if (!admin) {
    throw new HttpError(404, "No admin account found with this email");
  }

  const expectedOtp = getStaticAdminOtp();
  if (!verifyStaticOtp(otp, expectedOtp)) {
    throw new HttpError(400, "Invalid OTP");
  }

  admin.passwordHash = await bcrypt.hash(newPassword, SALT_ROUNDS);
  await admin.save();

  return {
    message:
      "Admin password reset successfully. You can now sign in with your new password.",
  };
};
