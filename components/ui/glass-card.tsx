import { cn } from "@/lib/utils";
import * as React from "react";

export function GlassCard({
  children,
  className,
}: React.PropsWithChildren<{ className?: string }>) {
  return (
    <div className={cn("glass dark:glass-dark inner-shadow", className)}>
      {children}
    </div>
  );
}



