"use client";

import { LinePath } from "@visx/shape";
import { curveCatmullRom } from "d3-shape";
import { scaleLinear, scalePoint } from "@visx/scale";
import { max } from "d3-array";
import { motion, useReducedMotion } from "framer-motion";
import * as React from "react";

export type Point = { date: string; value: number };

export function HydrationSpline({ data, height = 120 }: { data: Point[]; height?: number }) {
  const prefersReduced = useReducedMotion();
  const width = 600;
  const [hoverX, setHoverX] = React.useState<number | null>(null);
  const xScale = scalePoint<string>({ domain: data.map((d: Point) => d.date), range: [0, width] });
  const yScale = scaleLinear<number>({ domain: [0, (max(data, (d: Point) => d.value) ?? 100) + 10], range: [height, 0] });
  const pathData = data.map((d: Point) => ({ x: xScale(d.date) ?? 0, y: yScale(d.value) }));
  const nearest = hoverX == null ? null : pathData.reduce((p, c) => (Math.abs(c.x - hoverX) < Math.abs((p?.x ?? Infinity) - hoverX) ? c : p), pathData[0]);

  return (
    <div className="relative w-full overflow-hidden rounded-3xl">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full">
        <defs>
          <linearGradient id="pdHydrationStroke" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--pd-aqua)" />
            <stop offset="100%" stopColor="#26A69A" />
          </linearGradient>
          <filter id="pdHydrationGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {[0.25, 0.5, 0.75].map((f, i) => (
          <line key={i} x1={0} x2={width} y1={height * f} y2={height * f} stroke="#FFFFFF" strokeOpacity={0.06} />
        ))}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: prefersReduced ? 0 : 0.4 }}>
          <LinePath
            data={pathData}
            x={(d) => d.x}
            y={(d) => d.y}
            curve={curveCatmullRom.alpha(0.5)}
            stroke="#4CAF50"
            strokeOpacity={0.25}
            strokeWidth={8}
            style={{ filter: "url(#pdHydrationGlow)" }}
          />
          <LinePath
            data={pathData}
            x={(d) => d.x}
            y={(d) => d.y}
            curve={curveCatmullRom.alpha(0.5)}
            stroke="url(#pdHydrationStroke)"
            strokeWidth={3}
          />
        </motion.g>
        {pathData.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={3} fill="var(--pd-primary)" />
        ))}
        {nearest && (
          <g>
            <line x1={nearest.x} x2={nearest.x} y1={0} y2={height} stroke="#ffffff" strokeOpacity={0.1} />
            <circle cx={nearest.x} cy={nearest.y} r={5} fill="var(--pd-primary)" />
          </g>
        )}
      </svg>
      <svg viewBox={`0 0 ${width} ${height}`} className="pointer-events-none absolute inset-0 h-full w-full">
        {/* overlay only for tooltip container sizing */}
      </svg>
      <div
        className="absolute inset-0"
        onMouseMove={(e) => {
          const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
          setHoverX(e.clientX - rect.left);
        }}
        onMouseLeave={() => setHoverX(null)}
      />
    </div>
  );
}


