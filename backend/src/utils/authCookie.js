import { AUTH_COOKIE_NAMES } from "../constants/cookies.js";

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

const getCookieOptions = () => ({
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
});

export const setAuthCookie = (res, role, token) => {
  const cookieName = AUTH_COOKIE_NAMES[role];
  if (!cookieName) throw new Error(`Unsupported cookie role: ${role}`);

  res.cookie(cookieName, token, {
    ...getCookieOptions(),
    maxAge: ONE_DAY_MS,
  });
};

export const clearAuthCookie = (res, role) => {
  const cookieName = AUTH_COOKIE_NAMES[role];
  if (!cookieName) throw new Error(`Unsupported cookie role: ${role}`);

  res.clearCookie(cookieName, getCookieOptions());
};

export const parseCookieHeader = (cookieHeader) => {
  const cookies = {};
  if (!cookieHeader || typeof cookieHeader !== "string") return cookies;

  for (const part of cookieHeader.split(";")) {
    const separatorIdx = part.indexOf("=");
    if (separatorIdx === -1) continue;
    const key = part.slice(0, separatorIdx).trim();
    const rawVal = part.slice(separatorIdx + 1).trim();
    if (!key) continue;
    try {
      cookies[key] = decodeURIComponent(rawVal);
    } catch {
      cookies[key] = rawVal;
    }
  }
  return cookies;
};
