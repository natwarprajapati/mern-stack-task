import type { User } from "./user.model";

export interface UserDeletedEvent {
  _id: string;
}

export interface ClientServerToClientEvents {
  "user:updated": (user: User) => void;
  "user:deleted": (payload: UserDeletedEvent) => void;
  "user:password_changed": (payload: UserDeletedEvent) => void;
}

export type ClientClientToServerEvents = Record<string, never>;
