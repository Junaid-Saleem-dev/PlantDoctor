"use client";

import { RiskLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

interface RiskBadgeProps {
  level: RiskLevel;
  score?: number;
  className?: string;
}

export function RiskBadge({ level, score, className }: RiskBadgeProps) {
  const colors = {
    low: "bg-green-500/20 text-green-500 border-green-500/30",
    medium: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
    high: "bg-red-500/20 text-red-500 border-red-500/30",
  };

  return (
    <div
      className={cn(
        "ios-caption inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1",
        colors[level],
        className
      )}
    >
      <div
        className={cn(
          "h-2 w-2 rounded-full",
          level === "low" && "bg-green-500",
          level === "medium" && "bg-yellow-500",
          level === "high" && "bg-red-500"
        )}
      />
      <span className="font-medium capitalize">{level}</span>
      {score !== undefined && <span className="text-xs opacity-75">({score})</span>}
    </div>
  );
}

