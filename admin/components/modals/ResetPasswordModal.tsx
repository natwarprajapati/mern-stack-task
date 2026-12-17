"use client";

import type React from "react";
import { useState, type FormEvent } from "react";
import { CheckCircle2, KeyRound } from "lucide-react";
import { ErrorAlert } from "@/components/common/ErrorAlert";
import { FormField } from "@/components/common/FormField";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ResetPasswordStep } from "@/models";
import {
  requestAdminResetOtp,
  resetAdminPassword,
} from "@/services/adminAuth.service";
import { getErrorMessage } from "@/utils/apiClient";

interface ResetPasswordModalProps {
  open: boolean;
  defaultEmail?: string;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

export const ResetPasswordModal: React.FC<ResetPasswordModalProps> = ({
  open,
  defaultEmail = "",
  onClose,
  onSuccess,
}) => {
  const [step, setStep] = useState<ResetPasswordStep>("request-otp");
  const [email, setEmail] = useState<string>(defaultEmail);
  const [otp, setOtp] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [infoMessage, setInfoMessage] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleRequestOtp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setInfoMessage("");
    setSubmitting(true);

    try {
      const response = await requestAdminResetOtp({ email });
      setEmail(response.email);
      setInfoMessage(response.message);
      setStep("reset-password");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetPassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (newPassword !== confirmPassword) {
      setError("New password and confirm password must match.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await resetAdminPassword({
        email,
        otp,
        newPassword,
        confirmPassword,
      });
      onSuccess(response.message);
      onClose();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-primary" />
            Reset Admin Password
          </DialogTitle>
          <DialogDescription>
            {step === "request-otp"
              ? "Enter your admin email to initiate a password reset."
              : `Enter the 6-digit verification OTP and choose a new password for ${email}.`}
          </DialogDescription>
        </DialogHeader>

        {step === "request-otp" ? (
          <form onSubmit={handleRequestOtp} className="space-y-4">
            <FormField
              id="reset-admin-email"
              label="Admin Email"
              type="email"
              required
              autoFocus
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <ErrorAlert message={error} />

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? "Sending OTP..." : "Continue with OTP"}
              </Button>
            </DialogFooter>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-4">
            {infoMessage && (
              <Alert variant="info">
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                <AlertDescription>{infoMessage}</AlertDescription>
              </Alert>
            )}

            <FormField
              id="reset-otp"
              label="Verification OTP"
              type="text"
              inputMode="numeric"
              pattern="[0-9]{6}"
              maxLength={6}
              required
              autoFocus
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <FormField
              id="reset-new-password"
              label="New Password"
              type="password"
              minLength={6}
              required
              placeholder="Min 6 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />

            <FormField
              id="reset-confirm-password"
              label="Confirm Password"
              type="password"
              minLength={6}
              required
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <ErrorAlert message={error} />

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setError("");
                  setStep("request-otp");
                }}
                disabled={submitting}
              >
                Back
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? "Resetting..." : "Reset Password"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
