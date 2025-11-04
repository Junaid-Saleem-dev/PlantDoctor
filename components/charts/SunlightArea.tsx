"use client";

import { AreaClosed, LinePath } from "@visx/shape";
import { curveBasis } from "d3-shape";
import { scaleLinear, scalePoint } from "@visx/scale";
import { max } from "d3-array";
import { motion, useReducedMotion } from "framer-motion";

export type Point = { label: string; value: number };

export function SunlightArea({ data, height = 140 }: { data: Point[]; height?: number }) {
  const prefersReduced = useReducedMotion();
  const width = 600;
  const xScale = scalePoint<string>({ domain: data.map((d: Point) => d.label), range: [0, width] });
  const yScale = scaleLinear<number>({ domain: [0, (max(data, (d: Point) => d.value) ?? 10) + 2], range: [height, 0] });
  const points = data.map((d: Point) => ({ x: xScale(d.label) ?? 0, y: yScale(d.value) }));

  return (
    <div className="relative w-full overflow-hidden rounded-3xl">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full">
        <defs>
          <linearGradient id="pdSunStroke" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--pd-gold)" />
            <stop offset="100%" stopColor="#FBC02D" />
          </linearGradient>
          <linearGradient id="pdSunFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--pd-gold)" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#FBC02D" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f, i) => (
          <line key={i} x1={0} x2={width} y1={height * f} y2={height * f} stroke="#FFFFFF" strokeOpacity={0.06} />
        ))}
        <AreaClosed
          data={points}
          x={(d) => d.x}
          y={(d) => d.y}
          yScale={yScale}
          curve={curveBasis}
          fill="url(#pdSunFill)"
        />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: prefersReduced ? 0 : 0.5 }}>
          <LinePath data={points} x={(d) => d.x} y={(d) => d.y} curve={curveBasis} stroke="url(#pdSunStroke)" strokeWidth={3} />
        </motion.g>
        {points.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={3}
            fill="#FDD835"
            animate={prefersReduced ? undefined : { r: [3, 4.5, 3] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.03 }}
          />
        ))}
      </svg>
    </div>
  );
}


