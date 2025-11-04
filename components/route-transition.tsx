"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";

export function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const variants = {
    hidden: { opacity: 0, y: prefersReduced ? 0 : 8 },
    show: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: prefersReduced ? 0 : -6 },
  };
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial="hidden"
        animate="show"
        exit="exit"
        variants={variants}
        transition={{ duration: prefersReduced ? 0 : 0.25, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}



