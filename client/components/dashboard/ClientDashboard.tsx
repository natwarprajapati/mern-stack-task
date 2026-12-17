"use client";

import type React from "react";
import { LoadingScreen } from "@/components/common/LoadingScreen";
import { BalanceCard } from "@/components/dashboard/BalanceCard";
import { ProfileDetailsCard } from "@/components/dashboard/ProfileDetailsCard";
import { ClientHeader } from "@/components/layout/ClientHeader";
import { useRealtimeClient } from "@/hooks/useRealtimeClient";

export const ClientDashboard: React.FC = () => {
  const { user, loading, bumpDirection, logout } = useRealtimeClient();

  if (loading || !user) {
    return <LoadingScreen message="Loading your account..." />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <ClientHeader userName={user.name} onLogout={() => void logout()} />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-6 px-4 py-6 sm:px-6">
        <BalanceCard amount={user.amount} bumpDirection={bumpDirection} />
        <ProfileDetailsCard user={user} />
      </main>
    </div>
  );
};
