"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Upload, ScanLine, Grid3x3, X } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { ScanMode, Diagnosis, ScanContext, BatchScan } from "@/lib/types";
import { BatchTriageMode } from "@/components/scan/BatchTriageMode";
import { ContextForm } from "@/components/scan/ContextForm";
import { DiagnosisModal } from "@/components/diagnosis/DiagnosisModal";
import { TreatmentComposer } from "@/components/treatment/TreatmentComposer";
import { TreatmentPlan } from "@/lib/types";
import { getTreatmentOptions } from "@/lib/knowledge/treatments";
import { cn } from "@/lib/utils";

export default function ScanPage() {
  const [mode, setMode] = useState<ScanMode>("single");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [context, setContext] = useState<ScanContext | null>(null);
  const [showContextForm, setShowContextForm] = useState(false);
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);
  const [treatmentPlan, setTreatmentPlan] = useState<TreatmentPlan | null>(null);
  const [showDiagnosisModal, setShowDiagnosisModal] = useState(false);
  const [batchScans, setBatchScans] = useState<BatchScan[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setShowContextForm(true);
  };

  const handleContextSubmit = (ctx: ScanContext) => {
    setContext(ctx);
    setShowContextForm(false);
    analyzeImage();
  };

  const analyzeImage = async () => {
    if (!file) return;
    
    setIsAnalyzing(true);
    
    // Mock AI analysis
    await new Promise((r) => setTimeout(r, 1500));
    
    const mockDiagnosis: Diagnosis = {
      id: `diag-${Date.now()}`,
      type: "Overwatering",
      confidence: 0.78,
      date: new Date().toISOString(),
      notes: "Yellowing leaves with brown edges suggest overwatering. Reduce watering frequency and ensure proper drainage.",
      visualCues: [
        {
          description: "Yellowing leaves with brown edges",
          confidence: 0.85,
          location: "leaves",
        },
        {
          description: "Soggy soil texture",
          confidence: 0.72,
          location: "general",
        },
      ],
      alternatives: [
        {
          type: "Nutrient Deficiency",
          confidence: 0.45,
          reasoning: "Similar leaf discoloration pattern",
        },
        {
          type: "Fungal Infection",
          confidence: 0.32,
          reasoning: "Brown spots could indicate fungal growth",
        },
      ],
    };
    
    setDiagnosis(mockDiagnosis);
    
    // Generate treatment plan
    const treatments = getTreatmentOptions(mockDiagnosis.type);
    const plan: TreatmentPlan = {
      id: `plan-${Date.now()}`,
      diagnosisId: mockDiagnosis.id,
      plantId: "temp-plant", // Would be actual plant ID
      steps: [
        {
          id: "step-1",
          day: 0,
          title: "Stop Watering",
          description: "Allow soil to dry completely before next watering",
          duration: "Immediate",
        },
        {
          id: "step-2",
          day: 2,
          title: "Check Drainage",
          description: "Ensure pot has drainage holes and remove excess water",
          duration: "10 minutes",
        },
        {
          id: "step-3",
          day: 7,
          title: "Resume Careful Watering",
          description: "Water only when top inch of soil is dry",
          duration: "5 minutes",
        },
      ],
      constraints: [],
      estimatedDuration: 14,
      createdAt: new Date().toISOString(),
    };
    
    setTreatmentPlan(plan);
    setShowDiagnosisModal(true);
    setIsAnalyzing(false);
  };

  const handleBatchComplete = (scans: BatchScan[]) => {
    setBatchScans(scans);
    // Process batch scans
    // For now, just show first scan result
    if (scans.length > 0) {
      // Would process each scan individually
      setMode("single");
    }
  };

  const handleReset = () => {
    setFile(null);
    setPreview(null);
    setContext(null);
    setShowContextForm(false);
    setDiagnosis(null);
    setTreatmentPlan(null);
    setShowDiagnosisModal(false);
    setBatchScans([]);
  };

  return (
    <div className="pb-28">
      <Navbar />
      <main className="mx-auto mt-6 w-full max-w-3xl px-4 md:px-6">
        {/* Mode Toggle */}
        <div className="mb-6">
          <h1 className="ios-title-lg mb-4">Scan Plant</h1>
          <div className="glass dark:glass-dark flex gap-2 rounded-2xl p-1">
            <motion.button
              onClick={() => {
                setMode("single");
                handleReset();
              }}
              className={cn(
                "tap flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm",
                mode === "single"
                  ? "bg-(--pd-purple) text-white"
                  : "text-foreground/70"
              )}
              whileTap={{ scale: 0.98 }}
            >
              <ScanLine className="h-4 w-4" />
              <span>Single</span>
            </motion.button>
            <motion.button
              onClick={() => {
                setMode("batch");
                handleReset();
              }}
              className={cn(
                "tap flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm",
                mode === "batch"
                  ? "bg-(--pd-purple) text-white"
                  : "text-foreground/70"
              )}
              whileTap={{ scale: 0.98 }}
            >
              <Grid3x3 className="h-4 w-4" />
              <span>Batch</span>
            </motion.button>
          </div>
        </div>

        {/* Batch Mode */}
        {mode === "batch" && (
          <BatchTriageMode
            onComplete={handleBatchComplete}
            onCancel={() => {
              setMode("single");
              handleReset();
            }}
          />
        )}

        {/* Single Mode */}
        {mode === "single" && (
          <>
            {/* Upload Section */}
            {!preview && !showContextForm && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass dark:glass-dark rounded-3xl p-8 text-center"
              >
                <div className="mb-6 flex justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-(--pd-purple)/20">
                    <Camera className="h-10 w-10 text-(--pd-purple)" />
                  </div>
                </div>
                <h2 className="ios-title mb-2">Upload Plant Photo</h2>
                <p className="ios-caption ios-tertiary mb-6">
                  Capture or select an image to diagnose plant issues
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <motion.button
                    onClick={() => inputRef.current?.click()}
                    className="tap flex items-center justify-center gap-2 rounded-full bg-(--pd-purple) px-6 py-3 text-white"
                    whileTap={{ scale: 0.98 }}
                  >
                    <Upload className="h-4 w-4" />
                    <span className="ios-sub">Choose File</span>
                  </motion.button>
                  <motion.button
                    onClick={() => inputRef.current?.click()}
                    className="tap flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3"
                    whileTap={{ scale: 0.98 }}
                  >
                    <Camera className="h-4 w-4" />
                    <span className="ios-sub">Use Camera</span>
                  </motion.button>
                </div>
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={handleFileSelect}
                />
              </motion.div>
            )}

            {/* Preview & Context Form */}
            {preview && showContextForm && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                <div className="glass dark:glass-dark overflow-hidden rounded-3xl">
                  <div className="relative aspect-[4/3] w-full">
                    <Image src={preview} alt="Preview" fill className="object-cover" />
                    <button
                      onClick={handleReset}
                      className="absolute right-4 top-4 rounded-full bg-black/50 p-2 text-white backdrop-blur-sm"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <ContextForm
                  onComplete={handleContextSubmit}
                  onSkip={() => {
                    setShowContextForm(false);
                    analyzeImage();
                  }}
                />
              </motion.div>
            )}

            {/* Analyzing State */}
            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass dark:glass-dark rounded-3xl p-12 text-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="mx-auto mb-4 h-16 w-16 rounded-full border-4 border-(--pd-purple)/20 border-t-(--pd-purple)"
                />
                <p className="ios-sub">Analyzing your plant...</p>
                <p className="ios-caption ios-tertiary mt-2">
                  This may take a few seconds
                </p>
              </motion.div>
            )}
          </>
        )}

        {/* Diagnosis Modal */}
        <AnimatePresence>
          {showDiagnosisModal && diagnosis && (
            <DiagnosisModal
              diagnosis={diagnosis}
              onClose={() => setShowDiagnosisModal(false)}
              onFeedback={(feedback) => {
                console.log("User feedback:", feedback);
              }}
              onCorrect={(correctedType) => {
                console.log("User correction:", correctedType);
                setDiagnosis({ ...diagnosis, type: correctedType, userCorrected: true });
              }}
            />
          )}
        </AnimatePresence>

        {/* Treatment Plan */}
        {treatmentPlan && !showDiagnosisModal && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <div className="glass dark:glass-dark rounded-3xl p-6">
              <h2 className="ios-title-lg mb-4">Treatment Plan</h2>
              <TreatmentComposer
                plan={treatmentPlan}
                onUpdatePlan={setTreatmentPlan}
                onCreateReminder={(stepId, plantId, dueDate) => {
                  console.log("Create reminder:", { stepId, plantId, dueDate });
                }}
              />
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
