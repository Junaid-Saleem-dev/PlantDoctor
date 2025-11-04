"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface PlantFrameOverlayProps {
  isAligned: boolean;
  onCapture: () => void;
}

export function PlantFrameOverlay({ isAligned, onCapture }: PlantFrameOverlayProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="relative w-full max-w-md">
        {/* Frame guide */}
        <div className="relative aspect-[4/3] w-full">
          {/* Outer frame */}
          <div className="absolute inset-0 rounded-3xl border-4 border-white/80 shadow-2xl" />
          
          {/* Corner guides */}
          <div className="absolute -top-2 -left-2 h-8 w-8 border-l-4 border-t-4 border-white" />
          <div className="absolute -top-2 -right-2 h-8 w-8 border-r-4 border-t-4 border-white" />
          <div className="absolute -bottom-2 -left-2 h-8 w-8 border-b-4 border-l-4 border-white" />
          <div className="absolute -bottom-2 -right-2 h-8 w-8 border-b-4 border-r-4 border-white" />
          
          {/* Center alignment dot */}
          <motion.div
            className={cn(
              "absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full",
              isAligned ? "bg-green-500" : "bg-yellow-500"
            )}
            animate={{ scale: isAligned ? [1, 1.2, 1] : [1, 1.1, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          
          {/* Alignment indicator */}
          {isAligned && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="flex items-center gap-2 rounded-full bg-green-500/90 px-4 py-2 backdrop-blur-sm">
                <Check className="h-4 w-4 text-white" />
                <span className="ios-caption text-white">Aligned</span>
              </div>
            </motion.div>
          )}
        </div>
        
        {/* Instructions */}
        <div className="mt-4 text-center">
          <p className="ios-body text-white">
            Position the pot within the frame
          </p>
          <p className="ios-caption ios-muted mt-1 text-white/70">
            {isAligned ? "Tap to capture" : "Move closer or adjust angle"}
          </p>
        </div>
        
        {/* Capture button */}
        <motion.button
          onClick={onCapture}
          disabled={!isAligned}
          className={cn(
            "ios-sub mt-6 w-full rounded-full py-4 text-white shadow-lg",
            isAligned
              ? "bg-(--pd-purple) tap"
              : "bg-gray-500/50 cursor-not-allowed"
          )}
          whileTap={isAligned ? { scale: 0.95 } : {}}
        >
          Capture
        </motion.button>
      </div>
    </div>
  );
}

