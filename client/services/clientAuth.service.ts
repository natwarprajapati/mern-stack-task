import type {
  ClientLoginPayload,
  ClientLoginResponse,
  ClientProfileResponse,
  LogoutResponse,
} from "@/models";
import { clientHttpRequest } from "@/utils/apiClient";

export const loginClient = async (
  payload: ClientLoginPayload,
): Promise<ClientLoginResponse> =>
  clientHttpRequest<ClientLoginResponse, ClientLoginPayload>("/auth/login", {
    method: "POST",
    body: payload,
  });

export const logoutClient = async (): Promise<LogoutResponse> =>
  clientHttpRequest<LogoutResponse>("/auth/logout", {
    method: "POST",
  });

export const fetchCurrentUser = async (): Promise<ClientProfileResponse> =>
  clientHttpRequest<ClientProfileResponse>("/auth/profile");
