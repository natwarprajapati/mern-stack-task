import * as React from "react";
import { cn } from "@/utils/cn";

export const Separator: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => (
  <div
    data-slot="separator"
    className={cn("h-[1px] w-full shrink-0 bg-border", className)}
    {...props}
  />
);
