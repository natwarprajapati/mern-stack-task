import { Server } from "socket.io";
import { Admin } from "../models/Admin.model.js";
import { User } from "../models/User.model.js";
import { AUTH_COOKIE_NAMES } from "../constants/cookies.js";
import { ROLES } from "../constants/roles.js";
import { SOCKET_EVENTS, SOCKET_CLIENT_TYPES } from "../constants/socketEvents.js";
import { parseCookieHeader } from "../utils/authCookie.js";
import { verifyToken } from "../utils/jwtToken.js";

let io = null;

const ADMINS_ROOM = "admins";
const getUserRoom = (id) => `user:${id}`;

export const initSocketServer = (httpServer, origins) => {
  io = new Server(httpServer, {
    cors: { origin: origins, credentials: true },
  });

  // Handshake auth: verifies HttpOnly cookie (or auth.token fallback) against the role's DB.
  io.use(async (socket, next) => {
    try {
      const { token: authToken, type } = socket.handshake.auth || {};
      const validTypes = Object.values(SOCKET_CLIENT_TYPES);
      if (!validTypes.includes(type)) {
        return next(new Error("unauthorized"));
      }

      const role = type === SOCKET_CLIENT_TYPES.ADMIN ? ROLES.ADMIN : ROLES.USER;
      const cookies = parseCookieHeader(socket.handshake.headers?.cookie);
      const token = cookies[AUTH_COOKIE_NAMES[role]] || authToken;
      if (!token) {
        return next(new Error("unauthorized"));
      }

      const payload = verifyToken(role, token);
      const Model = role === ROLES.ADMIN ? Admin : User;

      const account = await Model.findById(payload.id).select("_id tokenVersion");
      if (!account) {
        return next(new Error("unauthorized"));
      }

      if (
        role === ROLES.USER &&
        (payload.tokenVersion ?? 0) !== (account.tokenVersion ?? 0)
      ) {
        return next(new Error("unauthorized"));
      }

      socket.data.role = role;
      socket.data.id = String(account._id);
      next();
    } catch {
      next(new Error("unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    if (socket.data.role === ROLES.ADMIN) {
      socket.join(ADMINS_ROOM);
    } else {
      socket.join(getUserRoom(socket.data.id));
    }
  });

  return io;
};

export const emitUserCreated = (user) => {
  io?.to(ADMINS_ROOM).emit(SOCKET_EVENTS.USER_CREATED, user);
};

export const emitUserUpdated = (user, { notifyUser = true } = {}) => {
  io?.to(ADMINS_ROOM).emit(SOCKET_EVENTS.USER_UPDATED, user);
  if (notifyUser) {
    io?.to(getUserRoom(user._id)).emit(SOCKET_EVENTS.USER_UPDATED, user);
  }
};

export const emitUserPasswordChanged = (id) => {
  const payload = { _id: String(id) };
  io?.to(getUserRoom(id)).emit(SOCKET_EVENTS.USER_PASSWORD_CHANGED, payload);
  // Allow the event to flush before disconnecting the user's active sockets.
  setTimeout(() => io?.in(getUserRoom(id)).disconnectSockets(true), 300);
};

export const emitUserDeleted = (id) => {
  const payload = { _id: String(id) };
  io?.to(ADMINS_ROOM).emit(SOCKET_EVENTS.USER_DELETED, payload);
  io?.to(getUserRoom(id)).emit(SOCKET_EVENTS.USER_DELETED, payload);
  // Allow the deletion event to flush before disconnecting the user's active sockets.
  setTimeout(() => io?.in(getUserRoom(id)).disconnectSockets(true), 300);
};
