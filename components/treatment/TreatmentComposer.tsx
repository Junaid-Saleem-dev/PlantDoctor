"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TreatmentPlan, Constraint, TreatmentStep as TreatmentStepType } from "@/lib/types";
import { ConstraintFilter } from "./ConstraintFilter";
import { TreatmentStep } from "./TreatmentStep";
import { cn } from "@/lib/utils";

interface TreatmentComposerProps {
  plan: TreatmentPlan;
  onUpdatePlan?: (plan: TreatmentPlan) => void;
  onCreateReminder?: (stepId: string, plantId: string, dueDate: string) => void;
  onSwapStep?: (stepId: string, alternativeId: string) => void;
  className?: string;
}

export function TreatmentComposer({
  plan,
  onUpdatePlan,
  onCreateReminder,
  onSwapStep,
  className,
}: TreatmentComposerProps) {
  const [selectedConstraints, setSelectedConstraints] = useState<Constraint[]>(plan.constraints || []);

  const handleToggleConstraint = (constraint: Constraint) => {
    const newConstraints = selectedConstraints.includes(constraint)
      ? selectedConstraints.filter((c) => c !== constraint)
      : [...selectedConstraints, constraint];
    setSelectedConstraints(newConstraints);
    onUpdatePlan?.({ ...plan, constraints: newConstraints });
  };

  const handleCreateReminder = (stepId: string) => {
    const step = plan.steps.find((s) => s.id === stepId);
    if (!step) return;
    
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + step.day);
    
    onCreateReminder?.(stepId, plan.plantId, dueDate.toISOString());
    
    // Mark reminder as created
    const updatedSteps = plan.steps.map((s) =>
      s.id === stepId ? { ...s, reminderCreated: true } : s
    );
    onUpdatePlan?.({ ...plan, steps: updatedSteps });
  };

  const handleSwapStep = (stepId: string) => {
    const step = plan.steps.find((s) => s.id === stepId);
    if (!step || !step.alternatives || step.alternatives.length === 0) return;
    
    // For now, swap with first alternative (in real app, show selection UI)
    const alternative = step.alternatives[0];
    const updatedSteps = plan.steps.map((s) =>
      s.id === stepId ? alternative : s
    );
    onUpdatePlan?.({ ...plan, steps: updatedSteps });
    onSwapStep?.(stepId, alternative.id);
  };

  const availableConstraints: Constraint[] = [
    "no-chemicals",
    "pet-safe",
    "budget",
    "no-purchase",
    "organic-only",
  ];

  return (
    <div className={cn("space-y-6", className)}>
      {/* Constraints */}
      <div>
        <h3 className="ios-sub mb-3 ios-muted">Preferences</h3>
        <ConstraintFilter
          constraints={availableConstraints}
          selected={selectedConstraints}
          onToggle={handleToggleConstraint}
        />
      </div>

      {/* Timeline */}
      <div>
        <h3 className="ios-sub mb-3 ios-muted">
          Treatment Timeline ({plan.estimatedDuration} days)
        </h3>
        <div className="space-y-4">
          {plan.steps.map((step, idx) => (
            <TreatmentStep
              key={step.id}
              step={step}
              onCreateReminder={handleCreateReminder}
              onSwap={handleSwapStep}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

