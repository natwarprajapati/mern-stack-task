"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import type { BalanceBumpDirection, SessionEndReason, User } from "@/models";
import { fetchCurrentUser, logoutClient } from "@/services/clientAuth.service";
import { ApiError } from "@/utils/apiClient";
import { createClientSocket } from "@/utils/socketClient";

interface UseRealtimeClientResult {
  user: User | null;
  loading: boolean;
  bumpDirection: BalanceBumpDirection;
  logout: (reason?: SessionEndReason) => Promise<void>;
}

export const useRealtimeClient = (): UseRealtimeClientResult => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [bumpDirection, setBumpDirection] =
    useState<BalanceBumpDirection>(null);
  const bumpTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const redirectToLogin = useCallback(
    (reason?: SessionEndReason) => {
      router.replace(
        reason ? `${ROUTES.LOGIN}?reason=${reason}` : ROUTES.LOGIN,
      );
    },
    [router],
  );

  const logout = useCallback(
    async (reason?: SessionEndReason) => {
      try {
        await logoutClient();
      } catch {
        // Redirect even if cookie clear request fails
      }
      redirectToLogin(reason);
    },
    [redirectToLogin],
  );

  const triggerBump = useCallback(
    (direction: Exclude<BalanceBumpDirection, null>) => {
      setBumpDirection(direction);
      if (bumpTimerRef.current) {
        clearTimeout(bumpTimerRef.current);
      }
      bumpTimerRef.current = setTimeout(() => {
        setBumpDirection(null);
      }, 1500);
    },
    [],
  );

  useEffect(() => {
    let cancelled = false;

    const loadProfile = async () => {
      try {
        const { user: profile } = await fetchCurrentUser();
        if (cancelled) return;
        setUser(profile);
        setLoading(false);
      } catch (err) {
        if (cancelled) return;
        if (
          err instanceof ApiError &&
          (err.status === 401 || err.status === 403)
        ) {
          redirectToLogin("expired");
          return;
        }
        redirectToLogin();
      }
    };

    void loadProfile();

    return () => {
      cancelled = true;
    };
  }, [redirectToLogin]);

  useEffect(() => {
    if (!user?._id) return;

    const socket = createClientSocket();

    socket.on("connect_error", (err) => {
      if (err.message === "unauthorized") {
        void logout("expired");
      }
    });

    socket.on("user:updated", (updatedUser) => {
      setUser((prev) => {
        if (prev && updatedUser.amount !== prev.amount) {
          triggerBump(updatedUser.amount > prev.amount ? "up" : "down");
        }
        return updatedUser;
      });
    });

    socket.on("user:deleted", () => {
      void logout("deleted");
    });

    socket.on("user:password_changed", () => {
      void logout("password-changed");
    });

    return () => {
      socket.disconnect();
      if (bumpTimerRef.current) {
        clearTimeout(bumpTimerRef.current);
      }
    };
  }, [logout, triggerBump, user?._id]);

  return {
    user,
    loading,
    bumpDirection,
    logout,
  };
};
