"use client";

import type React from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoadingScreen } from "@/components/common/LoadingScreen";
import { ROUTES } from "@/constants/routes";
import { fetchCurrentAdmin } from "@/services/adminAuth.service";

const AdminHomePage: React.FC = () => {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    const resolveInitialRoute = async () => {
      try {
        await fetchCurrentAdmin();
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

export default AdminHomePage;
