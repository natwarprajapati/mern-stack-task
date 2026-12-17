import type React from "react";
import { AlertCircle, Info } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface StatusAlertProps {
  message: string;
  variant?: "destructive" | "info";
}

export const StatusAlert: React.FC<StatusAlertProps> = ({
  message,
  variant = "destructive",
}) => {
  if (!message) return null;

  return (
    <Alert variant={variant}>
      {variant === "destructive" ? (
        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
      ) : (
        <Info className="h-4 w-4 shrink-0 mt-0.5" />
      )}
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
};
