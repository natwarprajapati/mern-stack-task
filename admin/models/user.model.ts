import type { DeleteUserTarget } from "./deleteUser.model";

export interface User {
  _id: string;
  name: string;
  city: string;
  email: string;
  mobile: string;
  amount: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateUserPayload {
  name: string;
  city: string;
  email: string;
  mobile: string;
  amount: number;
  password: string;
}

export interface UpdateUserPayload {
  name?: string;
  city?: string;
  email?: string;
  mobile?: string;
  amount?: number;
  password?: string;
}

export interface AddAmountPayload {
  amount: number;
}

export interface UsersListResponse {
  users: User[];
}

export interface UserResponse {
  user: User;
}

export type ActiveUserModal =
  | { type: "create" }
  | { type: "edit"; user: User }
  | { type: "amount"; user: User }
  | { type: "delete"; user: DeleteUserTarget }
  | null;
