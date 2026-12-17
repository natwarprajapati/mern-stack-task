import type { User } from "./user.model";

export type DeleteUserTarget = Pick<User, "_id" | "name" | "email">;

export interface DeleteUserResponse {
  message: string;
  _id: string;
}

export interface DeleteUserModalProps {
  open: boolean;
  user: DeleteUserTarget;
  onClose: () => void;
  onDeleted: (userId: string) => void;
}
