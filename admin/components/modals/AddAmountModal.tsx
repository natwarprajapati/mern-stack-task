"use client";

import type React from "react";
import { useState, type FormEvent } from "react";
import { ErrorAlert } from "@/components/common/ErrorAlert";
import { FormField } from "@/components/common/FormField";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { User } from "@/models";
import { addUserAmount } from "@/services/adminUsers.service";
import { getErrorMessage } from "@/utils/apiClient";
import { formatCurrency } from "@/utils/formatters";

interface AddAmountModalProps {
  open: boolean;
  user: User;
  onClose: () => void;
  onSaved: (user: User) => void;
}

export const AddAmountModal: React.FC<AddAmountModalProps> = ({
  open,
  user,
  onClose,
  onSaved,
}) => {
  const [rawValue, setRawValue] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [saving, setSaving] = useState<boolean>(false);

  const delta = Number(rawValue);
  const isValidDelta =
    rawValue.trim() !== "" && Number.isFinite(delta) && delta !== 0;
  const projectedBalance = isValidDelta ? user.amount + delta : null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValidDelta) return;

    setError("");
    setSaving(true);
    try {
      const { user: updatedUser } = await addUserAmount(user._id, {
        amount: delta,
      });
      onSaved(updatedUser);
      onClose();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Amount</DialogTitle>
          <DialogDescription>
            {user.name} · Current balance:{" "}
            <strong className="text-foreground">
              {formatCurrency(user.amount)}
            </strong>
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField
            id="delta-amount"
            label="Amount to add"
            type="number"
            step="0.01"
            autoFocus
            required
            placeholder="e.g. 500 (negative to deduct)"
            value={rawValue}
            onChange={(e) => setRawValue(e.target.value)}
          />

          {projectedBalance !== null && (
            <Alert variant={projectedBalance < 0 ? "destructive" : "success"}>
              <AlertDescription>
                New real-time balance will be{" "}
                <strong>{formatCurrency(projectedBalance)}</strong>
              </AlertDescription>
            </Alert>
          )}

          <ErrorAlert message={error} />

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="success"
              disabled={saving || !isValidDelta}
            >
              {saving ? "Updating..." : "Add to Balance"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
