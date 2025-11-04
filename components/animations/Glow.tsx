import { motion, useReducedMotion } from "framer-motion";

export function Glow({ className = "" }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      className={`pointer-events-none absolute -z-10 h-40 w-40 rounded-full bg-[color:var(--pd-secondary)]/40 blur-3xl ${className}`}
      initial={{ opacity: 0.3, y: 0 }}
      animate={prefersReduced ? { opacity: 0.4 } : { opacity: 0.6, y: [0, -6, 0] }}
      transition={prefersReduced ? { duration: 0 } : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
