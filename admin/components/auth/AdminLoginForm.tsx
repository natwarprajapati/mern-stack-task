"use client";

import type React from "react";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { ErrorAlert } from "@/components/common/ErrorAlert";
import { FormField } from "@/components/common/FormField";
import { ResetPasswordModal } from "@/components/modals/ResetPasswordModal";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ROUTES } from "@/constants/routes";
import type { AdminLoginPayload } from "@/models";
import { fetchCurrentAdmin, loginAdmin } from "@/services/adminAuth.service";
import { getErrorMessage } from "@/utils/apiClient";

export const AdminLoginForm: React.FC = () => {
  const router = useRouter();
  const [form, setForm] = useState<AdminLoginPayload>({
    email: "",
    password: "",
  });
  const [error, setError] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [resetModalOpen, setResetModalOpen] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;

    const checkExistingSession = async () => {
      try {
        await fetchCurrentAdmin();
        if (!cancelled) {
          router.replace(ROUTES.DASHBOARD);
        }
      } catch {
        // Not signed in yet; remain on login screen
      }
    };

    void checkExistingSession();

    return () => {
      cancelled = true;
    };
  }, [router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);
    try {
      await loginAdmin(form);
      router.replace(ROUTES.DASHBOARD);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="space-y-2">
          <Badge className="w-fit gap-1 uppercase tracking-wider">
            <ShieldCheck className="h-3 w-3" />
            Admin
          </Badge>
          <CardTitle className="text-2xl">Admin Login</CardTitle>
          <CardDescription>
            Sign in to manage client users and balances.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormField
              id="admin-email"
              label="Email"
              type="email"
              required
              autoFocus
              placeholder="Enter Your Email"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
            />

            <FormField
              id="admin-password"
              label="Password"
              type="password"
              required
              placeholder="Enter Your Password"
              value={form.password}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, password: e.target.value }))
              }
            />

            {successMessage && (
              <Alert variant="success">
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                <AlertDescription>{successMessage}</AlertDescription>
              </Alert>
            )}

            <ErrorAlert message={error} />

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </Button>

            <div className="text-center">
              <Button
                type="button"
                variant="link"
                size="sm"
                onClick={() => {
                  setError("");
                  setSuccessMessage("");
                  setResetModalOpen(true);
                }}
              >
                Forgot Password?
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {resetModalOpen && (
        <ResetPasswordModal
          open={resetModalOpen}
          defaultEmail={form.email}
          onClose={() => setResetModalOpen(false)}
          onSuccess={(message) => setSuccessMessage(message)}
        />
      )}
    </main>
  );
};
