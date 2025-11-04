"use client";

import { motion } from "framer-motion";

export function ProgressRing({
  size = 120,
  stroke = 12,
  value,
  children,
}: {
  size?: number;
  stroke?: number;
  value: number; // 0-100
  children?: React.ReactNode;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(100, Math.max(0, value));
  const dash = (progress / 100) * circumference;

  return (
    <div style={{ width: size, height: size }} className="relative">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeOpacity={0.15}
          strokeWidth={stroke}
          fill="transparent"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#pdGradient)"
          strokeWidth={stroke}
          fill="transparent"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: progress / 100 }}
          transition={{ type: "spring", stiffness: 60, damping: 20 }}
          strokeDasharray={`${circumference}`}
          strokeDashoffset={`${circumference - dash}`}
        />
        <defs>
          <linearGradient id="pdGradient" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--pd-secondary)" />
            <stop offset="100%" stopColor="var(--pd-primary)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-2xl font-semibold">
        {children}
      </div>
    </div>
  );
}



