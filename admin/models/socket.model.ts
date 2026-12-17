import type { User } from "./user.model";

export interface UserDeletedEvent {
  _id: string;
}

export interface AdminServerToClientEvents {
  "user:created": (user: User) => void;
  "user:updated": (user: User) => void;
  "user:deleted": (payload: UserDeletedEvent) => void;
}

export type AdminClientToServerEvents = Record<string, never>;
