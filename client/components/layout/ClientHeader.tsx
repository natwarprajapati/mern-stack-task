"use client";

import type React from "react";
import { LogOut, UserRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ClientHeaderProps {
  userName?: string;
  onLogout: () => void;
}

export const ClientHeader: React.FC<ClientHeaderProps> = ({
  userName,
  onLogout,
}) => (
  <header className="sticky top-0 z-10 border-b border-border bg-card/95 backdrop-blur">
    <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
      <div className="flex items-center gap-2.5">
        <Badge className="gap-1 uppercase tracking-wider">
          <UserRound className="h-3 w-3" />
          Client
        </Badge>
        <span className="text-base font-semibold tracking-tight">
          My Account
        </span>
      </div>

      <div className="flex items-center gap-3">
        {userName && (
          <span className="hidden text-sm text-muted-foreground sm:inline">
            {userName}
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
