"use client";

import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { PreventiveTask } from "@/lib/types";
import { RiskBadge } from "./RiskBadge";
import { cn } from "@/lib/utils";

interface PreventiveTaskCardProps {
  task: PreventiveTask;
  onComplete?: (taskId: string) => void;
  className?: string;
}

export function PreventiveTaskCard({ task, onComplete, className }: PreventiveTaskCardProps) {
  const dueDate = new Date(task.dueDate);
  const isOverdue = dueDate < new Date() && !task.completed;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "glass dark:glass-dark tap relative overflow-hidden rounded-2xl p-4",
        task.completed && "opacity-60",
        isOverdue && "ring-2 ring-red-500/50",
        className
      )}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="mb-2 flex items-center gap-2">
            {task.completed ? (
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            ) : (
              <AlertCircle className="h-4 w-4 text-orange-500" />
            )}
            <h4 className="ios-sub">{task.title}</h4>
          </div>
          <p className="ios-caption ios-tertiary">{task.description}</p>
          <div className="mt-3 flex items-center gap-2">
            <RiskBadge level={task.riskLevel} />
            <span className="ios-caption ios-tertiary">
              Due: {dueDate.toLocaleDateString()}
            </span>
          </div>
        </div>
        {!task.completed && onComplete && (
          <motion.button
            onClick={() => onComplete(task.id)}
            className="tap rounded-full bg-(--pd-purple) px-4 py-2 text-sm text-white"
            whileTap={{ scale: 0.95 }}
          >
            Complete
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

