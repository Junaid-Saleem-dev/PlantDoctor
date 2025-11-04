"use client";

import { LinePath } from "@visx/shape";
import { scaleLinear } from "@visx/scale";
import { max, min } from "d3-array";

export type MiniPoint = { x: number; y: number };

export function MiniSparkline({
  data,
  width = 140,
  height = 44,
  stroke = "#4CAF50",
}: {
  data: MiniPoint[];
  width?: number;
  height?: number;
  stroke?: string;
}) {
  const xScale = scaleLinear<number>({ domain: [0, Math.max(1, data.length - 1)], range: [0, width] });
  const yMin = (min(data, (d) => d.y) ?? 0) - 2;
  const yMax = (max(data, (d) => d.y) ?? 100) + 2;
  const yScale = scaleLinear<number>({ domain: [yMin, yMax], range: [height, 0] });

  const pts = data.map((d, i) => ({ x: xScale(i), y: yScale(d.y) }));

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-[44px] w-full">
      <line x1={0} x2={width} y1={height - 1} y2={height - 1} stroke="currentColor" strokeOpacity={0.08} />
      <LinePath data={pts} x={(d) => d.x} y={(d) => d.y} stroke={stroke} strokeWidth={2} />
      {pts.length > 0 ? <circle cx={pts[pts.length - 1].x} cy={pts[pts.length - 1].y} r={3} fill={stroke} /> : null}
    </svg>
  );
}



