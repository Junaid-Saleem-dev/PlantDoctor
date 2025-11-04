"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AnimatedGradientBackground() {
  const prefersReduced = useReducedMotion();
  return (
    <div className="pointer-events-none relative -z-10 w-full">
      <motion.div
        className="absolute -top-24 left-0 h-64 w-64 rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(76,175,80,0.25), transparent)" }}
        initial={{ opacity: 0.3, x: 0, y: 0 }}
        animate={prefersReduced ? { opacity: 0.35 } : { opacity: 0.6, x: [0, 20, 0], y: [0, -10, 0] }}
        transition={{ duration: prefersReduced ? 0 : 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -top-10 right-6 h-72 w-72 rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(165,214,167,0.2), transparent)" }}
        initial={{ opacity: 0.2, x: 0, y: 0 }}
        animate={prefersReduced ? { opacity: 0.3 } : { opacity: 0.5, x: [0, -15, 0], y: [0, 8, 0] }}
        transition={{ duration: prefersReduced ? 0 : 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}



