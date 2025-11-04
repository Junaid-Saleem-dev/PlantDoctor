"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Eye } from "lucide-react";
import { VisualCue } from "@/lib/types";
import { cn } from "@/lib/utils";

interface WhyChipProps {
  cues: VisualCue[];
  className?: string;
}

export function WhyChip({ cues, className }: WhyChipProps) {
  const [expanded, setExpanded] = useState(false);

  if (!cues || cues.length === 0) return null;

  return (
    <div className={cn("relative", className)}>
      <motion.button
        onClick={() => setExpanded(!expanded)}
        className="tap flex items-center gap-2 rounded-full bg-white/20 px-3 py-1.5 text-sm backdrop-blur-sm dark:bg-black/30"
        whileTap={{ scale: 0.95 }}
      >
        <Eye className="h-3.5 w-3.5" />
        <span className="ios-caption">Why?</span>
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            className="glass dark:glass-dark absolute top-full z-10 mt-2 w-64 rounded-2xl p-4 shadow-xl"
          >
            <p className="ios-sub mb-2">Visual Indicators:</p>
            <ul className="space-y-2">
              {cues.map((cue, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-(--pd-purple)" />
                  <div className="flex-1">
                    <p className="ios-caption">{cue.description}</p>
                    {cue.location && (
                      <p className="ios-caption ios-tertiary mt-0.5">
                        Location: {cue.location}
                      </p>
                    )}
                    <div className="mt-1 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full bg-(--pd-purple)"
                          style={{ width: `${cue.confidence * 100}%` }}
                        />
                      </div>
                      <span className="ios-caption ios-tertiary text-xs">
                        {(cue.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

