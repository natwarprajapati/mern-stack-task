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
import type { CreateUserPayload, UpdateUserPayload, User } from "@/models";
import { createUser, updateUser } from "@/services/adminUsers.service";
import { getErrorMessage } from "@/utils/apiClient";

interface UserFormModalProps {
  open: boolean;
  user: User | null;
  onClose: () => void;
  onSaved: (user: User) => void;
}

interface UserFormState {
  name: string;
  city: string;
  email: string;
  mobile: string;
  amount: string;
  password: string;
}

const getInitialFormState = (user: User | null): UserFormState => ({
  name: user?.name ?? "",
  city: user?.city ?? "",
  email: user?.email ?? "",
  mobile: user?.mobile ?? "",
  amount: String(user?.amount ?? 0),
  password: "",
});

export const UserFormModal: React.FC<UserFormModalProps> = ({
  open,
  user,
  onClose,
  onSaved,
}) => {
  const isEditing = Boolean(user);
  const [form, setForm] = useState<UserFormState>(() =>
    getInitialFormState(user),
  );
  const [error, setError] = useState<string>("");
  const [saving, setSaving] = useState<boolean>(false);

  const updateField = (key: keyof UserFormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      const numericAmount = Number(form.amount);
      if (isEditing && user) {
        const payload: UpdateUserPayload = {
          name: form.name,
          city: form.city,
          email: form.email,
          mobile: form.mobile,
          amount: numericAmount,
          ...(form.password ? { password: form.password } : {}),
        };
        const { user: savedUser } = await updateUser(user._id, payload);
        onSaved(savedUser);
      } else {
        const payload: CreateUserPayload = {
          name: form.name,
          city: form.city,
          email: form.email,
          mobile: form.mobile,
          amount: numericAmount,
          password: form.password,
        };
        const { user: savedUser } = await createUser(payload);
        onSaved(savedUser);
      }
      onClose();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit User" : "Create User"}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update user profile details. Changes sync to the client app immediately."
              : "Add a new user account in the client database."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              id="user-name"
              label="Name"
              required
              placeholder="Enter Name"
              value={form.name}
              onChange={(e) => updateField("name")(e.target.value)}
            />
            <FormField
              id="user-city"
              label="City"
              required
              placeholder="Enter City"
              value={form.city}
              onChange={(e) => updateField("city")(e.target.value)}
            />
            <FormField
              id="user-email"
              label="Email"
              type="email"
              required
              placeholder="Enter Email"
              value={form.email}
              onChange={(e) => updateField("email")(e.target.value)}
            />
            <FormField
              id="user-mobile"
              label="Mobile"
              required
              inputMode="numeric"
              pattern="[0-9]{10}"
              title="10 digit mobile number"
              placeholder="Enter Mobile"
              value={form.mobile}
              onChange={(e) => updateField("mobile")(e.target.value)}
            />
            <FormField
              id="user-amount"
              label={
                isEditing ? "Amount (overwrites balance)" : "Opening Amount"
              }
              type="number"
              min="0"
              step="0.01"
              required
              value={form.amount}
              onChange={(e) => updateField("amount")(e.target.value)}
            />
            <FormField
              id="user-password"
              label={isEditing ? "New Password (optional)" : "Password"}
              type="password"
              minLength={6}
              required={!isEditing}
              placeholder={
                isEditing ? "Leave blank to keep current" : "Min 6 characters"
              }
              value={form.password}
              onChange={(e) => updateField("password")(e.target.value)}
            />
          </div>

          <ErrorAlert message={error} />

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Create User"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
