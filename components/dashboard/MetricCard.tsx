"use client";

import { cn } from "@/lib/utils";
import { ProgressRing } from "@/components/ui/progress-ring";
import { motion, useReducedMotion } from "framer-motion";

export function MetricCard({
  title,
  value,
  sub,
  icon,
  primary = false,
  accentClass,
}: {
  title: string;
  value: string | number;
  sub?: string;
  icon?: React.ReactNode;
  primary?: boolean;
  accentClass?: string; // e.g. bg-(--pd-aqua)
}) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      className={cn(
        "glass dark:glass-dark inner-shadow tap relative overflow-hidden",
        primary ? "p-5 md:p-6" : "p-4"
      )}
      initial={{ opacity: 0, y: prefersReduced ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReduced ? 0 : 0.25 }}
    >
      <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/5 blur-2xl" />
      <div className="flex items-start justify-between">
        <div className="text-xs text-muted-foreground">{title}</div>
        <div className="text-muted-foreground/70 relative">
          {icon}
          {accentClass ? <span className={`absolute -right-1 -top-1 block h-2 w-2 rounded-full ${accentClass}`} /> : null}
        </div>
      </div>
      {primary ? (
        <div className="mt-3 flex items-center gap-4">
          <div>
            <div className="text-4xl md:text-5xl font-semibold text-foreground ios-number">{value}</div>
            {sub ? <div className="ios-sub ios-muted">{sub}</div> : null}
          </div>
          <div className="ml-auto">
            <ProgressRing value={Number(value)}>{value}</ProgressRing>
          </div>
        </div>
      ) : (
        <div className="mt-2 flex items-baseline gap-1">
          <div className="text-2xl md:text-3xl font-semibold text-foreground ios-number">{value}</div>
          {sub ? <div className="ios-sub ios-muted">{sub}</div> : null}
        </div>
      )}
    </motion.div>
  );
}


