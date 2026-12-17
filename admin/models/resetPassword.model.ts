export type ResetPasswordStep = "request-otp" | "reset-password";

export interface RequestResetOtpPayload {
  email: string;
}

export interface RequestResetOtpResponse {
  message: string;
  email: string;
}

export interface ResetAdminPasswordPayload {
  email: string;
  otp: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ResetAdminPasswordResponse {
  message: string;
}
