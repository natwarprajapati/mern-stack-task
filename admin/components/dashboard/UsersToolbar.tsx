"use client";

import type React from "react";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface UsersToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  onAddUser: () => void;
}

export const UsersToolbar: React.FC<UsersToolbarProps> = ({
  search,
  onSearchChange,
  onAddUser,
}) => (
  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <div className="relative flex-1">
      <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        className="pl-9"
        placeholder="Search by name, city, email, or mobile..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
    <Button onClick={onAddUser}>
      <Plus className="h-4 w-4" />
      Add User
    </Button>
  </div>
);
