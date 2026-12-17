import { ROLES } from "./roles.js";

export const AUTH_COOKIE_NAMES = Object.freeze({
  [ROLES.ADMIN]: "admin_token",
  [ROLES.USER]: "client_token",
});
