"use client";

import type React from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoadingScreen } from "@/components/common/LoadingScreen";
import { ROUTES } from "@/constants/routes";
import { fetchCurrentUser } from "@/services/clientAuth.service";

const ClientHomePage: React.FC = () => {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    const resolveInitialRoute = async () => {
      try {
        await fetchCurrentUser();
        if (!cancelled) router.replace(ROUTES.DASHBOARD);
      } catch {
        if (!cancelled) router.replace(ROUTES.LOGIN);
      }
    };

    void resolveInitialRoute();

    return () => {
      cancelled = true;
    };
  }, [router]);

  return <LoadingScreen message="Checking session..." />;
};

export default ClientHomePage;
