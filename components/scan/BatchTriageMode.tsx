"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Tag, Camera, ArrowRight, CheckCircle2 } from "lucide-react";
import { BatchScan, TriageItem } from "@/lib/types";
import { PlantFrameOverlay } from "./PlantFrameOverlay";
import { cn } from "@/lib/utils";

interface BatchTriageModeProps {
  onComplete: (scans: BatchScan[]) => void;
  onCancel: () => void;
}

export function BatchTriageMode({ onComplete, onCancel }: BatchTriageModeProps) {
  const [scans, setScans] = useState<BatchScan[]>([]);
  const [showFrame, setShowFrame] = useState(false);
  const [currentTag, setCurrentTag] = useState("");
  const [isAligned, setIsAligned] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setShowFrame(true);
        // Simulate alignment detection (in real app, use computer vision)
        setTimeout(() => setIsAligned(true), 1000);
      }
    } catch (error) {
      console.error("Camera access denied:", error);
      // Fallback to file input
      fileInputRef.current?.click();
    }
  };

  const captureImage = () => {
    if (!videoRef.current || !isAligned) return;
    
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0);
      const imageUrl = canvas.toDataURL("image/jpeg");
      
      const newScan: BatchScan = {
        id: `scan-${Date.now()}`,
        plantTag: currentTag || undefined,
        imageUrl,
        timestamp: new Date().toISOString(),
        priority: 0, // Will be calculated after analysis
        processed: false,
      };
      
      setScans([...scans, newScan]);
      setShowFrame(false);
      setCurrentTag("");
      setIsAligned(false);
      stopCamera();
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const imageUrl = URL.createObjectURL(file);
    const newScan: BatchScan = {
      id: `scan-${Date.now()}`,
      plantTag: currentTag || undefined,
      imageUrl,
      timestamp: new Date().toISOString(),
      priority: 0,
      processed: false,
    };
    
    setScans([...scans, newScan]);
    setCurrentTag("");
  };

  const removeScan = (id: string) => {
    setScans(scans.filter((s) => s.id !== id));
  };

  const calculateTriage = (scans: BatchScan[]): TriageItem[] => {
    // Mock triage calculation - in real app, this would analyze images
    return scans.map((scan) => ({
      scanId: scan.id,
      plantTag: scan.plantTag,
      severity: Math.random() > 0.5 ? "high" : Math.random() > 0.5 ? "medium" : "low",
      timeToAct: Math.floor(Math.random() * 72), // 0-72 hours
      priority: Math.floor(Math.random() * 100),
    }));
  };

  const handleAnalyze = () => {
    const triage = calculateTriage(scans);
    // Sort by priority (highest first)
    const sortedScans = [...scans].sort((a, b) => {
      const aTriage = triage.find((t) => t.scanId === a.id);
      const bTriage = triage.find((t) => t.scanId === b.id);
      return (bTriage?.priority || 0) - (aTriage?.priority || 0);
    });
    onComplete(sortedScans);
  };

  return (
    <div className="pb-28">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="ios-title-lg">Batch Triage</h2>
          <p className="ios-caption ios-tertiary mt-1">
            Scan multiple plants quickly
          </p>
        </div>
        <button onClick={onCancel} className="tap rounded-full p-2">
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Camera frame overlay */}
      {showFrame && (
        <PlantFrameOverlay
          isAligned={isAligned}
          onCapture={captureImage}
        />
      )}

      {/* Hidden video for camera */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="hidden"
        style={{ transform: "scaleX(-1)" }}
      />

      {/* Scan queue */}
      <div className="space-y-4">
        {scans.map((scan, index) => (
          <motion.div
            key={scan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass dark:glass-dark tap relative overflow-hidden rounded-3xl p-4"
          >
            <div className="flex items-start gap-4">
              <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl">
                <Image src={scan.imageUrl} alt={`Scan ${index + 1}`} fill className="object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                  <span className="ios-number text-2xl text-white">{index + 1}</span>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  {scan.plantTag ? (
                    <div className="flex items-center gap-1 rounded-full bg-white/20 px-2 py-1">
                      <Tag className="h-3 w-3" />
                      <span className="ios-caption">{scan.plantTag}</span>
                    </div>
                  ) : (
                    <span className="ios-caption ios-tertiary">Untagged</span>
                  )}
                </div>
                <p className="ios-caption ios-tertiary mt-1">
                  {new Date(scan.timestamp).toLocaleTimeString()}
                </p>
              </div>
              
              <button
                onClick={() => removeScan(scan.id)}
                className="tap rounded-full p-1 text-foreground/50 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add scan controls */}
      <div className="mt-6 space-y-3">
        {/* Tag input */}
        <div className="glass dark:glass-dark rounded-2xl p-4">
          <label className="ios-sub mb-2 block">Plant Tag (optional)</label>
          <input
            type="text"
            placeholder="e.g., Monstera #1"
            value={currentTag}
            onChange={(e) => setCurrentTag(e.target.value)}
            className="ios-body w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2 focus:border-white/40 focus:outline-none"
          />
        </div>

        {/* Capture button */}
        <motion.button
          onClick={startCamera}
          className="glass dark:glass-dark tap flex w-full items-center justify-center gap-3 rounded-3xl p-4"
          whileTap={{ scale: 0.98 }}
        >
          <Camera className="h-5 w-5" />
          <span className="ios-sub">Add Plant Scan</span>
        </motion.button>

        {/* Hidden file input fallback */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleFileSelect}
        />

        {/* Analyze button */}
        {scans.length > 0 && (
          <motion.button
            onClick={handleAnalyze}
            className="tap flex w-full items-center justify-center gap-2 rounded-3xl bg-(--pd-purple) p-4 text-white shadow-lg"
            whileTap={{ scale: 0.98 }}
          >
            <span className="ios-sub">Analyze {scans.length} Plant{scans.length > 1 ? "s" : ""}</span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        )}
      </div>
    </div>
  );
}

