import bcrypt from "bcryptjs";
import { User } from "../models/User.model.js";
import { ROLES } from "../constants/roles.js";
import { HttpError } from "../utils/HttpError.js";
import { signToken } from "../utils/jwtToken.js";

export const loginClient = async ({ email, password }) => {

  const user = await User.findOne({ email }).select("+passwordHash");
  const isValid = user && (await bcrypt.compare(password, user.passwordHash));
  if (!isValid) {
    throw new HttpError(401, "Invalid email or password");
  }

  return {
    token: signToken(ROLES.USER, user._id, user.tokenVersion ?? 0),
    user,
  };
};
