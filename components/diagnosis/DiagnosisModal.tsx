"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertCircle, CheckCircle2, MessageSquare } from "lucide-react";
import { Diagnosis } from "@/lib/types";
import { WhyChip } from "./WhyChip";
import { AlternativesList } from "./AlternativesList";
import { cn } from "@/lib/utils";

interface DiagnosisModalProps {
  diagnosis: Diagnosis;
  plantName?: string;
  onClose: () => void;
  onFeedback?: (feedback: string) => void;
  onCorrect?: (correctedType: string) => void;
  className?: string;
}

export function DiagnosisModal({
  diagnosis,
  plantName,
  onClose,
  onFeedback,
  onCorrect,
  className,
}: DiagnosisModalProps) {
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");

  const isHealthy = diagnosis.type === "Healthy";
  const confidencePercent = Math.round(diagnosis.confidence * 100);

  const handleFeedback = () => {
    if (feedbackText.trim()) {
      onFeedback?.(feedbackText);
      setShowFeedback(false);
      setFeedbackText("");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "glass dark:glass-dark relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-2xl",
          className
        )}
      >
        {/* Header */}
        <div className="mb-6 flex items-start justify-between">
          <div className="flex-1">
            {plantName && (
              <p className="ios-caption ios-tertiary mb-1">{plantName}</p>
            )}
            <div className="flex items-center gap-3">
              {isHealthy ? (
                <CheckCircle2 className="h-6 w-6 text-(--pd-health)" />
              ) : (
                <AlertCircle className="h-6 w-6 text-orange-500" />
              )}
              <h2 className="ios-title-lg">{diagnosis.type}</h2>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <div className="h-2 w-32 overflow-hidden rounded-full bg-white/10">
                <div
                  className={cn(
                    "h-full",
                    isHealthy ? "bg-(--pd-health)" : "bg-orange-500"
                  )}
                  style={{ width: `${confidencePercent}%` }}
                />
              </div>
              <span className="ios-caption ios-tertiary">
                {confidencePercent}% confidence
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="tap rounded-full p-2 text-foreground/70 hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Visual Cues (Why?) */}
        {diagnosis.visualCues && diagnosis.visualCues.length > 0 && (
          <div className="mb-6">
            <WhyChip cues={diagnosis.visualCues} />
          </div>
        )}

        {/* Notes */}
        {diagnosis.notes && (
          <div className="glass dark:glass-dark mb-6 rounded-2xl p-4">
            <p className="ios-body">{diagnosis.notes}</p>
          </div>
        )}

        {/* Alternatives */}
        {diagnosis.alternatives && diagnosis.alternatives.length > 0 && (
          <div className="mb-6">
            <AlternativesList
              alternatives={diagnosis.alternatives}
              onSelect={onCorrect ? (alt) => onCorrect(alt.type) : undefined}
            />
          </div>
        )}

        {/* Feedback Section */}
        <div className="border-t border-white/10 pt-4">
          <AnimatePresence>
            {!showFeedback ? (
              <motion.button
                key="show-feedback"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowFeedback(true)}
                className="tap flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-sm text-foreground/70 hover:bg-white/5"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Was this correct?</span>
              </motion.button>
            ) : (
              <motion.div
                key="feedback-form"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-2"
              >
                <textarea
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Tell us what you think the issue is..."
                  rows={3}
                  className="ios-body w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 focus:border-white/40 focus:outline-none"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setShowFeedback(false);
                      setFeedbackText("");
                    }}
                    className="tap flex-1 rounded-xl px-4 py-2 text-sm text-foreground/70"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleFeedback}
                    disabled={!feedbackText.trim()}
                    className={cn(
                      "tap flex-1 rounded-xl px-4 py-2 text-sm text-white",
                      feedbackText.trim()
                        ? "bg-(--pd-purple)"
                        : "bg-gray-500/50 cursor-not-allowed"
                    )}
                  >
                    Submit
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

