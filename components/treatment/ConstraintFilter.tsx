"use client";

import { motion } from "framer-motion";
import { Constraint } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ConstraintFilterProps {
  constraints: Constraint[];
  selected: Constraint[];
  onToggle: (constraint: Constraint) => void;
  className?: string;
}

const constraintLabels: Record<Constraint, string> = {
  "no-chemicals": "No Chemicals",
  "pet-safe": "Pet Safe",
  "budget": "Budget",
  "no-purchase": "No Purchase",
  "organic-only": "Organic Only",
};

export function ConstraintFilter({ constraints, selected, onToggle, className }: ConstraintFilterProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {constraints.map((constraint) => {
        const isSelected = selected.includes(constraint);
        return (
          <motion.button
            key={constraint}
            onClick={() => onToggle(constraint)}
            className={cn(
              "tap rounded-full px-4 py-2 text-sm",
              isSelected
                ? "bg-(--pd-purple) text-white"
                : "glass dark:glass-dark text-foreground/70"
            )}
            whileTap={{ scale: 0.95 }}
          >
            {constraintLabels[constraint]}
          </motion.button>
        );
      })}
    </div>
  );
}

