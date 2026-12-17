export interface Admin {
  _id: string;
  name: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminLoginPayload {
  email: string;
  password: string;
}

export interface AdminLoginResponse {
  admin: Admin;
}

export interface AdminProfileResponse {
  admin: Admin;
}

export interface LogoutResponse {
  message: string;
}
