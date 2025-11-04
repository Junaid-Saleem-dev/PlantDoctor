"use client";

import { motion } from "framer-motion";
import { AlternativeDiagnosis } from "@/lib/types";
import { cn } from "@/lib/utils";

interface AlternativesListProps {
  alternatives: AlternativeDiagnosis[];
  onSelect?: (alt: AlternativeDiagnosis) => void;
  className?: string;
}

export function AlternativesList({ alternatives, onSelect, className }: AlternativesListProps) {
  if (!alternatives || alternatives.length === 0) return null;

  return (
    <div className={cn("space-y-2", className)}>
      <p className="ios-sub ios-muted">Alternative possibilities:</p>
      {alternatives.map((alt, idx) => (
        <motion.button
          key={idx}
          onClick={() => onSelect?.(alt)}
          className={cn(
            "glass dark:glass-dark tap w-full rounded-xl p-3 text-left",
            onSelect && "hover:bg-white/10"
          )}
          whileTap={onSelect ? { scale: 0.98 } : {}}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.1 }}
        >
          <div className="flex items-center justify-between">
            <span className="ios-body">{alt.type}</span>
            <div className="flex items-center gap-2">
              <div className="h-2 w-16 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-(--pd-aqua)"
                  style={{ width: `${alt.confidence * 100}%` }}
                />
              </div>
              <span className="ios-caption ios-tertiary">
                {(alt.confidence * 100).toFixed(0)}%
              </span>
            </div>
          </div>
          {alt.reasoning && (
            <p className="ios-caption ios-tertiary mt-1">{alt.reasoning}</p>
          )}
        </motion.button>
      ))}
    </div>
  );
}

