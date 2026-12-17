"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import type { Admin, User } from "@/models";
import { fetchCurrentAdmin, logoutAdmin } from "@/services/adminAuth.service";
import { fetchUsers } from "@/services/adminUsers.service";
import { ApiError, getErrorMessage } from "@/utils/apiClient";
import { createAdminSocket } from "@/utils/socketClient";

interface UseRealtimeUsersResult {
  admin: Admin | null;
  users: User[];
  loading: boolean;
  error: string;
  upsertUser: (user: User) => void;
  removeUserById: (id: string) => void;
  logout: () => Promise<void>;
}

export const useRealtimeUsers = (): UseRealtimeUsersResult => {
  const router = useRouter();
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const redirectToLogin = useCallback(() => {
    router.replace(ROUTES.LOGIN);
  }, [router]);

  const logout = useCallback(async () => {
    try {
      await logoutAdmin();
    } catch {
      // Redirect even if cookie clear request fails offline
    }
    redirectToLogin();
  }, [redirectToLogin]);

  const upsertUser = useCallback((incomingUser: User) => {
    setUsers((prev) =>
      prev.some((existing) => existing._id === incomingUser._id)
        ? prev.map((existing) =>
            existing._id === incomingUser._id ? incomingUser : existing,
          )
        : [incomingUser, ...prev],
    );
  }, []);

  const removeUserById = useCallback((id: string) => {
    setUsers((prev) => prev.filter((user) => user._id !== id));
  }, []);

  useEffect(() => {
    let cancelled = false;

    const bootstrapSession = async () => {
      let adminVerified = false;
      try {
        const meResult = await fetchCurrentAdmin();
        if (cancelled) return;
        adminVerified = true;
        setAdmin(meResult.admin);

        const usersResult = await fetchUsers();
        if (cancelled) return;
        setUsers(usersResult.users);
        setLoading(false);
      } catch (err) {
        if (cancelled) return;
        if (
          !adminVerified ||
          (err instanceof ApiError &&
            (err.status === 401 ||
              err.status === 403 ||
              err.status === 0 ||
              err.status >= 500))
        ) {
          redirectToLogin();
          return;
        }
        setError(getErrorMessage(err));
        setLoading(false);
      }
    };

    void bootstrapSession();

    return () => {
      cancelled = true;
    };
  }, [redirectToLogin]);

  useEffect(() => {
    if (!admin) return;

    const socket = createAdminSocket();

    socket.on("connect_error", (err) => {
      if (err.message === "unauthorized") {
        void logout();
      }
    });

    socket.on("user:created", (user) => upsertUser(user));
    socket.on("user:updated", (user) => upsertUser(user));
    socket.on("user:deleted", ({ _id }) => removeUserById(_id));

    return () => {
      socket.disconnect();
    };
  }, [admin, logout, removeUserById, upsertUser]);

  return {
    admin,
    users,
    loading,
    error,
    upsertUser,
    removeUserById,
    logout,
  };
};
