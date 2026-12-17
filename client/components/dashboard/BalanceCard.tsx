import type React from "react";
import { TrendingDown, TrendingUp, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { BalanceBumpDirection } from "@/models";
import { cn } from "@/utils/cn";
import { formatCurrency } from "@/utils/formatters";

interface BalanceCardProps {
  amount: number;
  bumpDirection: BalanceBumpDirection;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({
  amount,
  bumpDirection,
}) => (
  <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-card to-teal-50/40">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <div className="space-y-1">
        <CardDescription>Current Balance</CardDescription>
        <CardTitle
          className={cn(
            "text-4xl font-bold tracking-tight tabular-nums transition-colors",
            bumpDirection === "up" && "animate-balance-bump text-emerald-600",
            bumpDirection === "down" && "animate-balance-bump text-red-600",
          )}
        >
          {formatCurrency(amount)}
        </CardTitle>
      </div>

      <div className="rounded-xl bg-primary/10 p-3 text-primary">
        <Wallet className="h-6 w-6" />
      </div>
    </CardHeader>

    <CardContent className="flex flex-wrap items-center justify-between gap-2 pt-2">
      <p className="text-xs text-muted-foreground">
        Updates instantly in real time when an administrator updates your
        balance.
      </p>
      {bumpDirection === "up" && (
        <Badge variant="success" className="gap-1">
          <TrendingUp className="h-3 w-3" />
          Balance Increased
        </Badge>
      )}
      {bumpDirection === "down" && (
        <Badge variant="destructive" className="gap-1">
          <TrendingDown className="h-3 w-3" />
          Balance Deducted
        </Badge>
      )}
    </CardContent>
  </Card>
);
