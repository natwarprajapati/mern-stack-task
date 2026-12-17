import type { User } from "./user.model";

export interface ClientLoginPayload {
  email: string;
  password: string;
}

export interface ClientLoginResponse {
  user: User;
}

export interface ClientProfileResponse {
  user: User;
}

export interface LogoutResponse {
  message: string;
}

export type SessionEndReason = "deleted" | "expired" | "password-changed";
