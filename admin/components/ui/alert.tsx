import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const alertVariants = cva(
  "relative w-full rounded-lg border px-4 py-3 text-sm flex items-start gap-2.5",
  {
    variants: {
      variant: {
        default: "border-border bg-card text-foreground",
        destructive: "border-red-200 bg-red-50 text-red-800",
        info: "border-indigo-200 bg-indigo-50 text-indigo-800",
        success: "border-emerald-200 bg-emerald-50 text-emerald-800",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface AlertProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

export const Alert: React.FC<AlertProps> = ({
  className,
  variant,
  ...props
}) => (
  <div
    role="alert"
    data-slot="alert"
    className={cn(alertVariants({ variant }), className)}
    {...props}
  />
);

export const AlertDescription: React.FC<
  React.HTMLAttributes<HTMLParagraphElement>
> = ({ className, ...props }) => (
  <div
    data-slot="alert-description"
    className={cn("text-sm leading-relaxed", className)}
    {...props}
  />
);
