import { io, type Socket } from "socket.io-client";
import type {
  ClientClientToServerEvents,
  ClientServerToClientEvents,
} from "@/models";
import { API_BASE_URL } from "./apiClient";

export type ClientSocket = Socket<
  ClientServerToClientEvents,
  ClientClientToServerEvents
>;

export const createClientSocket = (): ClientSocket =>
  io(API_BASE_URL, {
    withCredentials: true,
    auth: {
      type: "client",
    },
  });
