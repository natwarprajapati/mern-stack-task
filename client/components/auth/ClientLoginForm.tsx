"use client";

import type React from "react";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { UserRound } from "lucide-react";
import { FormField } from "@/components/common/FormField";
import { StatusAlert } from "@/components/common/StatusAlert";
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
import type { ClientLoginPayload } from "@/models";
import { fetchCurrentUser, loginClient } from "@/services/clientAuth.service";
import { getErrorMessage } from "@/utils/apiClient";

export const ClientLoginForm: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [form, setForm] = useState<ClientLoginPayload>({
    email: "",
    password: "",
  });
  const [error, setError] = useState<string>("");
  const [dismissedNotice, setDismissedNotice] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const reason = searchParams.get("reason");
  const notice = dismissedNotice
    ? ""
    : reason === "deleted"
      ? "Your account was removed by an administrator."
      : reason === "password-changed"
        ? "Your password was changed by an administrator. Please sign in with your new password."
        : reason === "expired"
          ? "Your session expired. Please sign in again."
          : "";

  useEffect(() => {
    let cancelled = false;

    const checkExistingSession = async () => {
      try {
        await fetchCurrentUser();
        if (!cancelled) {
          router.replace(ROUTES.DASHBOARD);
        }
      } catch {}
    };

    void checkExistingSession();

    return () => {
      cancelled = true;
    };
  }, [router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setDismissedNotice(true);
    setLoading(true);
    try {
      await loginClient(form);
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
            <UserRound className="h-3 w-3" />
            User
          </Badge>
          <CardTitle className="text-2xl">Welcome back</CardTitle>
          <CardDescription>Sign in to view your account.</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormField
              id="client-email"
              label="Email"
              type="email"
              required
              autoFocus
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
            />

            <FormField
              id="client-password"
              label="Password"
              type="password"
              required
              placeholder="••••••••"
              value={form.password}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, password: e.target.value }))
              }
            />

            <StatusAlert message={notice} variant="info" />
            <StatusAlert message={error} variant="destructive" />

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
};
