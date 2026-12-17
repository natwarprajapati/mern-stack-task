import { Admin } from "../models/Admin.model.js";
import { User } from "../models/User.model.js";
import { AUTH_COOKIE_NAMES } from "../constants/cookies.js";
import { ROLES } from "../constants/roles.js";
import { HttpError } from "../utils/HttpError.js";
import { verifyToken } from "../utils/jwtToken.js";

const extractAuthToken = (req, role) => {
  const cookieName = AUTH_COOKIE_NAMES[role];
  const cookieToken = cookieName ? req.cookies?.[cookieName] : null;
  if (cookieToken) return cookieToken;

  const header = req.headers.authorization || "";
  if (header.startsWith("Bearer ")) {
    return header.slice(7);
  }
  return null;
};

const createAuthMiddleware = (role, Model) => async (req, _res, next) => {
  try {
    const token = extractAuthToken(req, role);
    if (!token) {
      throw new HttpError(401, "Authentication required");
    }

    let payload;
    try {
      payload = verifyToken(role, token);
    } catch {
      throw new HttpError(401, "Invalid or expired token");
    }

    // Always verify against the role's own database so deleted accounts lose access immediately.
    const account = await Model.findById(payload.id);
    if (!account) {
      throw new HttpError(401, "Account no longer exists");
    }

    if (
      role === ROLES.USER &&
      (payload.tokenVersion ?? 0) !== (account.tokenVersion ?? 0)
    ) {
      throw new HttpError(401, "Session invalidated. Please sign in again");
    }

    req.account = account;
    next();
  } catch (err) {
    next(err);
  }
};

export const adminAuth = createAuthMiddleware(ROLES.ADMIN, Admin);
export const clientAuth = createAuthMiddleware(ROLES.USER, User);
