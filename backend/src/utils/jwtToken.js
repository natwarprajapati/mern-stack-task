import jwt from "jsonwebtoken";
import { ROLES } from "../constants/roles.js";

// Each role uses its own JWT secret so admin and client tokens are never interchangeable.
const secretResolvers = {
  [ROLES.ADMIN]: () => process.env.ADMIN_JWT_SECRET,
  [ROLES.USER]: () => process.env.CLIENT_JWT_SECRET,
};

const getSecret = (role) => {
  const resolve = secretResolvers[role];
  if (!resolve) throw new Error(`Unsupported token role: ${role}`);
  const secret = resolve();
  if (!secret) throw new Error(`Missing JWT secret for role: ${role}`);
  return secret;
};

export const signToken = (role, id, tokenVersion = 0) =>
  jwt.sign({ id: String(id), role, tokenVersion }, getSecret(role), {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  });

export const verifyToken = (role, token) => {
  const payload = jwt.verify(token, getSecret(role));
  if (payload.role !== role) {
    throw new Error("Token role mismatch");
  }
  return payload;
};
