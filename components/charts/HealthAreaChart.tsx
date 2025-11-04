"use client";

import { AreaClosed, LinePath } from "@visx/shape";
import { curveBasis } from "d3-shape";
import { scaleLinear, scaleTime } from "@visx/scale";
import { extent, max } from "d3-array";
import { motion, useReducedMotion } from "framer-motion";
import * as React from "react";

export type Point = { date: string; value: number };

export function HealthAreaChart({ data, height = 160 }: { data: Point[]; height?: number }) {
  const prefersReduced = useReducedMotion();
  const width = 600; // will be sized by parent using CSS; viewBox responsive
  const [hoverX, setHoverX] = React.useState<number | null>(null);

  const xDomain = extent(data, (d: Point) => new Date(d.date).getTime()) as [number, number];
  const yMaxVal = Math.max(100, (max(data, (d: Point) => d.value) ?? 100) + 5);

  const xScale = scaleTime<number>({ domain: xDomain, range: [0, width] });
  const yScale = scaleLinear<number>({ domain: [0, yMaxVal], range: [height, 0] });

  const pathData = data.map((d: Point) => ({ x: xScale(new Date(d.date).getTime()), y: yScale(d.value) }));
  const nearest = hoverX == null ? null : pathData.reduce((p, c) => (Math.abs(c.x - hoverX) < Math.abs((p?.x ?? Infinity) - hoverX) ? c : p), pathData[0]);

  return (
    <div className="relative w-full overflow-hidden rounded-3xl">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full">
        <defs>
          <linearGradient id="pdGradientHealth" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#66BB6A" />
            <stop offset="100%" stopColor="#2E7D32" />
          </linearGradient>
          <filter id="pdHealthGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g>
          {/* neutral grid lines */}
          {[0.25, 0.5, 0.75].map((f, i) => (
            <line key={i} x1={0} x2={width} y1={height * f} y2={height * f} stroke="#FFFFFF" strokeOpacity={0.06} />
          ))}
          <AreaClosed
            data={pathData}
            x={(d) => d.x}
            y={(d) => d.y}
            yScale={yScale}
            curve={curveBasis}
            fill="url(#pdGradientHealth)"
            opacity={0.25}
          />
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: prefersReduced ? 0 : 0.5 }}>
            {/* Glow under stroke */}
            <LinePath
              data={pathData}
              x={(d) => d.x}
              y={(d) => d.y}
              curve={curveBasis}
              stroke="#4CAF50"
              strokeOpacity={0.35}
              strokeWidth={8}
              style={{ filter: "url(#pdHealthGlow)" }}
            />
            <LinePath
              data={pathData}
              x={(d) => d.x}
              y={(d) => d.y}
              curve={curveBasis}
              stroke="url(#pdGradientHealth)"
              strokeWidth={3}
            />
          </motion.g>
          {/* Hover indicator */}
          {nearest && (
            <g>
              <line x1={nearest.x} x2={nearest.x} y1={0} y2={height} stroke="#ffffff" strokeOpacity={0.1} />
              <circle cx={nearest.x} cy={nearest.y} r={5} fill="#4CAF50" />
            </g>
          )}
        </g>
        <rect
          x={0}
          y={0}
          width={width}
          height={height}
          fill="transparent"
          onMouseMove={(e) => {
            const rect = (e.target as SVGRectElement).getBoundingClientRect();
            setHoverX(e.clientX - rect.left);
          }}
          onMouseLeave={() => setHoverX(null)}
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 -z-10 blur-3xl" style={{ background: "radial-gradient(120px 60px at 80% 20%, rgba(165,214,167,0.25), transparent)" }} />
      {nearest && (
        <div className="pointer-events-none absolute -translate-x-1/2 rounded-full bg-black/60 px-2 py-1 text-[10px] text-white" style={{ left: nearest.x, top: Math.max(0, nearest.y - 28) }}>
          {Math.round(yScale.invert(nearest.y))}
        </div>
      )}
    </div>
  );
}


