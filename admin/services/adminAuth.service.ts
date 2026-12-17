import type {
  AdminLoginPayload,
  AdminLoginResponse,
  AdminProfileResponse,
  LogoutResponse,
  RequestResetOtpPayload,
  RequestResetOtpResponse,
  ResetAdminPasswordPayload,
  ResetAdminPasswordResponse,
} from "@/models";
import { adminHttpRequest } from "@/utils/apiClient";

export const loginAdmin = async (payload: AdminLoginPayload): Promise<AdminLoginResponse> =>
  adminHttpRequest<AdminLoginResponse, AdminLoginPayload>("/auth/login", {
    method: "POST",
    body: payload,
  });

export const logoutAdmin = async (): Promise<LogoutResponse> =>
  adminHttpRequest<LogoutResponse>("/auth/logout", {
    method: "POST",
  });
  
export const fetchCurrentAdmin = async (): Promise<AdminProfileResponse> =>
  adminHttpRequest<AdminProfileResponse>("/auth/profile");

export const requestAdminResetOtp = async (
  payload: RequestResetOtpPayload
): Promise<RequestResetOtpResponse> =>
  adminHttpRequest<RequestResetOtpResponse, RequestResetOtpPayload>(
    "/auth/reset-password/request-otp",
    {
      method: "POST",
      body: payload,
    }
  );

export const resetAdminPassword = async (
  payload: ResetAdminPasswordPayload
): Promise<ResetAdminPasswordResponse> =>
  adminHttpRequest<ResetAdminPasswordResponse, ResetAdminPasswordPayload>(
    "/auth/reset-password",
    {
      method: "POST",
      body: payload,
    }
  );
