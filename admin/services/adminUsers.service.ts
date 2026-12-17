import type {
  AddAmountPayload,
  CreateUserPayload,
  DeleteUserResponse,
  UpdateUserPayload,
  UserResponse,
  UsersListResponse,
} from "@/models";
import { adminHttpRequest } from "@/utils/apiClient";

export const fetchUsers = async (search?: string): Promise<UsersListResponse> => {
  const query = search?.trim() ? `?search=${encodeURIComponent(search.trim())}` : "";
  return adminHttpRequest<UsersListResponse>(`/users${query}`);
};

export const createUser = async (payload: CreateUserPayload): Promise<UserResponse> =>
  adminHttpRequest<UserResponse, CreateUserPayload>("/users", {
    method: "POST",
    body: payload,
  });

export const updateUser = async (
  userId: string,
  payload: UpdateUserPayload
): Promise<UserResponse> =>
  adminHttpRequest<UserResponse, UpdateUserPayload>(`/users/${userId}`, {
    method: "PUT",
    body: payload,
  });

export const deleteUser = async (userId: string): Promise<DeleteUserResponse> =>
  adminHttpRequest<DeleteUserResponse>(`/users/${userId}`, {
    method: "DELETE",
  });

export const addUserAmount = async (
  userId: string,
  payload: AddAmountPayload
): Promise<UserResponse> =>
  adminHttpRequest<UserResponse, AddAmountPayload>(`/users/${userId}/add-amount`, {
    method: "PATCH",
    body: payload,
  });
