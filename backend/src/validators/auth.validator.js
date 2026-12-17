import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("must be a valid email"),
  password: z.string().min(1, "is required"),
});

export const requestAdminOtpSchema = z.object({
  email: z.string().trim().toLowerCase().email("must be a valid email"),
});

export const resetAdminPasswordSchema = z
  .object({
    email: z.string().trim().toLowerCase().email("must be a valid email"),
    otp: z
      .string()
      .trim()
      .regex(/^[0-9]{6}$/, "must be a 6-digit OTP"),
    newPassword: z.string().min(6, "must be at least 6 characters").max(72),
    confirmPassword: z.string().min(6, "must be at least 6 characters").max(72),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "passwords do not match",
  });
