import type React from "react";
import { Users, Wallet } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import type { User } from "@/models";
import { formatCurrency } from "@/utils/formatters";

interface DashboardStatsProps {
  users: User[];
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({ users }) => {
  const totalAmount = users.reduce((sum, user) => sum + user.amount, 0);

  return (
    <section className="grid gap-4 sm:grid-cols-2">
      <StatCard
        label="Total Users"
        value={users.length}
        icon={<Users className="h-5 w-5" />}
      />
      <StatCard
        label="Total Balance Pool"
        value={formatCurrency(totalAmount)}
        icon={<Wallet className="h-5 w-5" />}
      />
    </section>
  );
};
