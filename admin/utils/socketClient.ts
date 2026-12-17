import { io, type Socket } from "socket.io-client";
import type { AdminClientToServerEvents, AdminServerToClientEvents } from "@/models";
import { API_BASE_URL } from "./apiClient";

export type AdminSocket = Socket<AdminServerToClientEvents, AdminClientToServerEvents>;

export const createAdminSocket = (): AdminSocket =>
  io(API_BASE_URL, {
    withCredentials: true,
    auth: {
      type: "admin",
    },
  });
