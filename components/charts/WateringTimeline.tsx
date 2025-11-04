"use client";

import { scalePoint } from "@visx/scale";

export function WateringTimeline({ dates, height = 70 }: { dates: string[]; height?: number }) {
  const width = 600;
  const xScale = scalePoint<string>({ domain: dates, range: [20, width - 20] });
  const today = new Date().toDateString();
  return (
    <div className="relative w-full overflow-hidden rounded-3xl">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full">
        <line x1={20} y1={height / 2} x2={width - 20} y2={height / 2} stroke="currentColor" strokeOpacity={0.15} />
        {dates.map((d, i) => {
          const x = xScale(d) ?? 0;
          const isToday = new Date(d).toDateString() === today;
          return (
            <g key={i}>
              <circle cx={x} cy={height / 2} r={isToday ? 6 : 4} fill={isToday ? "var(--pd-primary)" : "currentColor"} fillOpacity={isToday ? 1 : 0.4} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}



