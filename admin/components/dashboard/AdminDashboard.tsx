"use client";

import type React from "react";
import { useMemo, useState } from "react";
import { ErrorAlert } from "@/components/common/ErrorAlert";
import { LoadingScreen } from "@/components/common/LoadingScreen";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { UsersTable } from "@/components/dashboard/UsersTable";
import { UsersToolbar } from "@/components/dashboard/UsersToolbar";
import { AdminHeader } from "@/components/layout/AdminHeader";
import { AddAmountModal } from "@/components/modals/AddAmountModal";
import { DeleteUserModal } from "@/components/modals/DeleteUserModal";
import { UserFormModal } from "@/components/modals/UserFormModal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRealtimeUsers } from "@/hooks/useRealtimeUsers";
import type { ActiveUserModal } from "@/models";

export const AdminDashboard: React.FC = () => {
  const { admin, users, loading, error, upsertUser, removeUserById, logout } =
    useRealtimeUsers();

  const [search, setSearch] = useState<string>("");
  const [activeModal, setActiveModal] = useState<ActiveUserModal>(null);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return users;
    return users.filter((user) =>
      [user.name, user.city, user.email, user.mobile].some((field) =>
        field.toLowerCase().includes(query),
      ),
    );
  }, [search, users]);

  if (loading || !admin) {
    return <LoadingScreen message="Loading admin workspace..." />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <AdminHeader admin={admin} onLogout={logout} />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 sm:px-6">
        <DashboardStats users={users} />

        <Card>
          <CardHeader className="space-y-4">
            <CardTitle className="text-lg">Users Directory</CardTitle>
            <UsersToolbar
              search={search}
              onSearchChange={setSearch}
              onAddUser={() => setActiveModal({ type: "create" })}
            />
          </CardHeader>

          <CardContent className="space-y-4">
            <ErrorAlert message={error} />

            <UsersTable
              users={filteredUsers}
              totalUsersCount={users.length}
              onAddAmount={(user) => setActiveModal({ type: "amount", user })}
              onEdit={(user) => setActiveModal({ type: "edit", user })}
              onDelete={(user) => setActiveModal({ type: "delete", user })}
            />
          </CardContent>
        </Card>
      </main>

      {(activeModal?.type === "create" || activeModal?.type === "edit") && (
        <UserFormModal
          key={
            activeModal.type === "edit" ? activeModal.user._id : "create-user"
          }
          open
          user={activeModal.type === "edit" ? activeModal.user : null}
          onClose={() => setActiveModal(null)}
          onSaved={(savedUser) => upsertUser(savedUser)}
        />
      )}

      {activeModal?.type === "amount" && (
        <AddAmountModal
          key={`amount-${activeModal.user._id}`}
          open
          user={activeModal.user}
          onClose={() => setActiveModal(null)}
          onSaved={(updatedUser) => upsertUser(updatedUser)}
        />
      )}

      {activeModal?.type === "delete" && (
        <DeleteUserModal
          key={`delete-${activeModal.user._id}`}
          open
          user={activeModal.user}
          onClose={() => setActiveModal(null)}
          onDeleted={(userId) => removeUserById(userId)}
        />
      )}
    </div>
  );
};
