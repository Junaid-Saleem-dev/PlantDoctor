"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Droplets, Sun, Move, CheckCircle2 } from "lucide-react";
import { ScanContext } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ContextFormProps {
  initialContext?: Partial<ScanContext>;
  symptoms?: string[]; // Detected symptoms to tailor questions
  onComplete: (context: ScanContext) => void;
  onSkip?: () => void;
}

export function ContextForm({ initialContext, symptoms, onComplete, onSkip }: ContextFormProps) {
  const [context, setContext] = useState<ScanContext>({
    wateringFrequency: initialContext?.wateringFrequency || "",
    lightHours: initialContext?.lightHours || undefined,
    recentMove: initialContext?.recentMove || false,
    symptoms: initialContext?.symptoms || [],
    environment: initialContext?.environment || "indoor",
  });

  // Determine which questions to show based on symptoms
  const showWateringQuestion = symptoms?.some((s) =>
    s.toLowerCase().includes("yellow") || s.toLowerCase().includes("overwater") || s.toLowerCase().includes("dry")
  );
  const showLightQuestion = symptoms?.some((s) =>
    s.toLowerCase().includes("pale") || s.toLowerCase().includes("stretch") || s.toLowerCase().includes("sun")
  );
  const showMoveQuestion = symptoms?.some((s) =>
    s.toLowerCase().includes("drop") || s.toLowerCase().includes("stress") || s.toLowerCase().includes("shock")
  );

  const handleSubmit = () => {
    onComplete(context);
  };

  const isComplete = context.environment && (showWateringQuestion ? context.wateringFrequency : true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass dark:glass-dark rounded-3xl p-6"
    >
      <div className="mb-4">
        <h3 className="ios-title">Quick Context</h3>
        <p className="ios-caption ios-tertiary mt-1">
          Help us understand your plant's environment
        </p>
      </div>

      <div className="space-y-4">
        {/* Environment */}
        <div>
          <label className="ios-sub mb-2 block">Environment</label>
          <div className="flex gap-2">
            {(["indoor", "outdoor", "greenhouse"] as const).map((env) => (
              <motion.button
                key={env}
                onClick={() => setContext({ ...context, environment: env })}
                className={cn(
                  "tap flex-1 rounded-xl px-4 py-3 text-sm",
                  context.environment === env
                    ? "bg-(--pd-purple) text-white"
                    : "glass dark:glass-dark text-foreground/70"
                )}
                whileTap={{ scale: 0.98 }}
              >
                {env.charAt(0).toUpperCase() + env.slice(1)}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Watering frequency - conditional */}
        {showWateringQuestion && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
          >
            <label className="ios-sub mb-2 flex items-center gap-2">
              <Droplets className="h-4 w-4" />
              Watering Frequency
            </label>
            <select
              value={context.wateringFrequency || ""}
              onChange={(e) => setContext({ ...context, wateringFrequency: e.target.value })}
              className="ios-body w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 focus:border-white/40 focus:outline-none"
            >
              <option value="">Select frequency...</option>
              <option value="Daily">Daily</option>
              <option value="Every 2-3 days">Every 2-3 days</option>
              <option value="Weekly">Weekly</option>
              <option value="Every 10-14 days">Every 10-14 days</option>
              <option value="Monthly">Monthly</option>
              <option value="As needed">As needed</option>
            </select>
          </motion.div>
        )}

        {/* Light hours - conditional */}
        {showLightQuestion && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
          >
            <label className="ios-sub mb-2 flex items-center gap-2">
              <Sun className="h-4 w-4" />
              Light Exposure (hours/day)
            </label>
            <input
              type="number"
              min="0"
              max="24"
              value={context.lightHours || ""}
              onChange={(e) =>
                setContext({
                  ...context,
                  lightHours: e.target.value ? parseInt(e.target.value) : undefined,
                })
              }
              placeholder="e.g., 6"
              className="ios-body w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 focus:border-white/40 focus:outline-none"
            />
          </motion.div>
        )}

        {/* Recent move - conditional */}
        {showMoveQuestion && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
          >
            <label className="ios-sub mb-2 flex items-center gap-2">
              <Move className="h-4 w-4" />
              Recently moved or repotted?
            </label>
            <div className="flex gap-2">
              {(["Yes", "No"] as const).map((option) => (
                <motion.button
                  key={option}
                  onClick={() =>
                    setContext({
                      ...context,
                      recentMove: option === "Yes",
                    })
                  }
                  className={cn(
                    "tap flex-1 rounded-xl px-4 py-3 text-sm",
                    (option === "Yes" && context.recentMove) ||
                    (option === "No" && context.recentMove === false)
                      ? "bg-(--pd-purple) text-white"
                      : "glass dark:glass-dark text-foreground/70"
                  )}
                  whileTap={{ scale: 0.98 }}
                >
                  {option}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Additional symptoms - always visible */}
        <div>
          <label className="ios-sub mb-2 block">Additional Symptoms (optional)</label>
          <textarea
            value={context.symptoms?.join(", ") || ""}
            onChange={(e) =>
              setContext({
                ...context,
                symptoms: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
              })
            }
            placeholder="e.g., yellow leaves, brown spots, wilting"
            rows={2}
            className="ios-body w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 focus:border-white/40 focus:outline-none"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex gap-3">
        {onSkip && (
          <motion.button
            onClick={onSkip}
            className="tap flex-1 rounded-xl px-4 py-3 text-sm text-foreground/70"
            whileTap={{ scale: 0.98 }}
          >
            Skip
          </motion.button>
        )}
        <motion.button
          onClick={handleSubmit}
          disabled={!isComplete}
          className={cn(
            "tap flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm text-white",
            isComplete
              ? "bg-(--pd-purple)"
              : "bg-gray-500/50 cursor-not-allowed"
          )}
          whileTap={isComplete ? { scale: 0.98 } : {}}
        >
          {isComplete && <CheckCircle2 className="h-4 w-4" />}
          Continue
        </motion.button>
      </div>
    </motion.div>
  );
}

