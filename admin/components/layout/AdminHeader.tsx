"use client";

import type React from "react";
import { LogOut, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Admin } from "@/models";

interface AdminHeaderProps {
  admin: Admin | null;
  onLogout: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  admin,
  onLogout,
}) => (
  <header className="sticky top-0 z-10 border-b border-border bg-card/95 backdrop-blur">
    <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
      <div className="flex items-center gap-2.5">
        <Badge className="gap-1 uppercase tracking-wider">
          <ShieldCheck className="h-3 w-3" />
          Admin
        </Badge>
        <span className="text-base font-semibold tracking-tight">
          User Management
        </span>
      </div>

      <div className="flex items-center gap-3">
        {admin?.email && (
          <span className="hidden text-sm text-muted-foreground sm:inline">
            {admin.email}
          </span>
        )}
        <Button variant="outline" size="sm" onClick={onLogout}>
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  </header>
);
