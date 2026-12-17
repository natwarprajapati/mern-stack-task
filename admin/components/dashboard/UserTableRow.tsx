"use client";

import type React from "react";
import { Pencil, PlusCircle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import type { User } from "@/models";
import { formatCurrency } from "@/utils/formatters";

interface UserTableRowProps {
  user: User;
  onAddAmount: (user: User) => void;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

export const UserTableRow: React.FC<UserTableRowProps> = ({
  user,
  onAddAmount,
  onEdit,
  onDelete,
}) => (
  <TableRow>
    <TableCell className="font-medium">{user.name}</TableCell>
    <TableCell>{user.city}</TableCell>
    <TableCell className="text-muted-foreground">{user.email}</TableCell>
    <TableCell>{user.mobile}</TableCell>
    <TableCell className="text-right font-semibold tabular-nums">
      {formatCurrency(user.amount)}
    </TableCell>
    <TableCell className="text-right">
      <div className="inline-flex items-center justify-end gap-2">
        <Button variant="success" size="sm" onClick={() => onAddAmount(user)}>
          <PlusCircle className="h-3.5 w-3.5" />
          Add Amount
        </Button>
        <Button variant="outline" size="sm" onClick={() => onEdit(user)}>
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </Button>
        <Button variant="destructive" size="sm" onClick={() => onDelete(user)}>
          <Trash2 className="h-3.5 w-3.5" />
          Delete
        </Button>
      </div>
    </TableCell>
  </TableRow>
);
