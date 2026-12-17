import type React from "react";
import type { ReactNode } from "react";

interface ProfileFieldItemProps {
  label: string;
  value: string;
  icon?: ReactNode;
}

export const ProfileFieldItem: React.FC<ProfileFieldItemProps> = ({
  label,
  value,
  icon,
}) => (
  <div className="rounded-lg border border-border bg-background/60 p-4 space-y-1">
    <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
      {icon}
      <span>{label}</span>
    </div>
    <p className="text-sm font-semibold text-foreground break-all">{value}</p>
  </div>
);
