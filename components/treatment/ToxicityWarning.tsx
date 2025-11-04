"use client";

import { AlertTriangle, Shield } from "lucide-react";
import { ToxicityLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ToxicityWarningProps {
  level: ToxicityLevel;
  petSafe?: boolean;
  className?: string;
}

export function ToxicityWarning({ level, petSafe, className }: ToxicityWarningProps) {
  if (level === "safe") return null;

  const colors = {
    caution: "bg-yellow-500/20 text-yellow-600 border-yellow-500/30",
    toxic: "bg-red-500/20 text-red-600 border-red-500/30",
    unknown: "bg-gray-500/20 text-gray-600 border-gray-500/30",
  };

  return (
    <div
      className={cn(
        "ios-caption flex items-center gap-2 rounded-full border px-3 py-1",
        colors[level],
        className
      )}
    >
      <AlertTriangle className="h-3.5 w-3.5" />
      <span className="font-medium capitalize">{level}</span>
      {petSafe === false && (
        <>
          <span className="opacity-50">•</span>
          <span>Not pet safe</span>
        </>
      )}
      {petSafe && (
        <>
          <Shield className="h-3.5 w-3.5 text-green-500" />
          <span>Pet safe</span>
        </>
      )}
    </div>
  );
}

