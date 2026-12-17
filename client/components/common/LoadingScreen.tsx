import type React from "react";
import { Skeleton } from "@/components/ui/skeleton";

interface LoadingScreenProps {
  message?: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  message = "Loading...",
}) => (
  <div className="min-h-screen flex flex-col items-center justify-center gap-3 p-6">
    <Skeleton className="h-8 w-44" />
    <p className="text-sm text-muted-foreground">{message}</p>
  </div>
);
