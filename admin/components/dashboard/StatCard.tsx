import type React from "react";
import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, icon }) => (
  <Card>
    <CardContent className="flex items-center justify-between p-5">
      <div className="space-y-1">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold tracking-tight">{value}</p>
      </div>
      {icon && (
        <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
          {icon}
        </div>
      )}
    </CardContent>
  </Card>
);
