"use client";

import { motion } from "framer-motion";
import { Bell, Clock, Swap } from "lucide-react";
import { TreatmentStep as TreatmentStepType } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TreatmentStepProps {
  step: TreatmentStepType;
  onCreateReminder?: (stepId: string) => void;
  onSwap?: (stepId: string) => void;
  className?: string;
}

export function TreatmentStep({ step, onCreateReminder, onSwap, className }: TreatmentStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("glass dark:glass-dark rounded-2xl p-4", className)}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-(--pd-purple)/20 text-(--pd-purple)">
              <span className="ios-number text-sm font-semibold">D{step.day}</span>
            </div>
            <h4 className="ios-sub">{step.title}</h4>
          </div>
          <p className="ios-body mt-2 text-foreground/80">{step.description}</p>
          {step.duration && (
            <div className="mt-2 flex items-center gap-1 text-sm text-foreground/60">
              <Clock className="h-3.5 w-3.5" />
              <span>{step.duration}</span>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 flex gap-2">
        {onCreateReminder && !step.reminderCreated && (
          <motion.button
            onClick={() => onCreateReminder(step.id)}
            className="tap flex flex-1 items-center justify-center gap-2 rounded-xl bg-(--pd-purple)/20 px-3 py-2 text-sm text-(--pd-purple)"
            whileTap={{ scale: 0.95 }}
          >
            <Bell className="h-4 w-4" />
            <span>Set Reminder</span>
          </motion.button>
        )}
        {step.reminderCreated && (
          <div className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-500/20 px-3 py-2 text-sm text-green-500">
            <Bell className="h-4 w-4" />
            <span>Reminder Set</span>
          </div>
        )}
        {onSwap && step.alternatives && step.alternatives.length > 0 && (
          <motion.button
            onClick={() => onSwap(step.id)}
            className="tap flex items-center gap-2 rounded-xl border border-white/20 px-3 py-2 text-sm text-foreground/70"
            whileTap={{ scale: 0.95 }}
          >
            <Swap className="h-4 w-4" />
            <span>Swap</span>
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

