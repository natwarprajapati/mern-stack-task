"use client";

import type React from "react";
import { useState } from "react";
import { ErrorAlert } from "@/components/common/ErrorAlert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { DeleteUserModalProps } from "@/models";
import { deleteUser } from "@/services/adminUsers.service";
import { getErrorMessage } from "@/utils/apiClient";

export const DeleteUserModal: React.FC<DeleteUserModalProps> = ({
  open,
  user,
  onClose,
  onDeleted,
}) => {
  const [error, setError] = useState<string>("");
  const [deleting, setDeleting] = useState<boolean>(false);

  const handleConfirmDelete = async () => {
    setError("");
    setDeleting(true);
    try {
      const result = await deleteUser(user._id);
      onDeleted(result._id);
      onClose();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Delete User</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete <strong>{user.name}</strong> (
            {user.email})? Their active client session will be terminated
            immediately.
          </DialogDescription>
        </DialogHeader>

        <ErrorAlert message={error} />

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleConfirmDelete}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete User"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
