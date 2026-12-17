"use client";

import type React from "react";
import { UserTableRow } from "@/components/dashboard/UserTableRow";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { User } from "@/models";

interface UsersTableProps {
  users: User[];
  totalUsersCount: number;
  onAddAmount: (user: User) => void;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

export const UsersTable: React.FC<UsersTableProps> = ({
  users,
  totalUsersCount,
  onAddAmount,
  onEdit,
  onDelete,
}) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Name</TableHead>
        <TableHead>City</TableHead>
        <TableHead>Email</TableHead>
        <TableHead>Mobile</TableHead>
        <TableHead className="text-right">Amount</TableHead>
        <TableHead className="text-right">Actions</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {users.length === 0 ? (
        <TableRow>
          <TableCell
            colSpan={6}
            className="py-10 text-center text-muted-foreground"
          >
            {totalUsersCount === 0
              ? 'No users yet. Click "Add User" to create the first user.'
              : "No users match your search."}
          </TableCell>
        </TableRow>
      ) : (
        users.map((user) => (
          <UserTableRow
            key={user._id}
            user={user}
            onAddAmount={onAddAmount}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      )}
    </TableBody>
  </Table>
);
