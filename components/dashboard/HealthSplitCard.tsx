"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { ProgressRing } from "@/components/ui/progress-ring";
import { MiniSparkline } from "@/components/charts/MiniSparkline";

export function HealthSplitCard({
  value,
  history,
  lastScan,
}: {
  value: number;
  history: Array<{ date: string; value: number }>;
  lastScan?: string;
}) {
  const points = history.slice(-7).map((d, i) => ({ x: i, y: d.value }));
  const status = value >= 80 ? "Great" : value >= 60 ? "Good" : value >= 40 ? "Fair" : "Poor";
  return (
    <GlassCard className="p-5">
      <div className="flex items-center gap-5">
        <div className="shrink-0">
          <ProgressRing value={value} size={92} stroke={10}>
            <span className="text-xl font-semibold ios-number">{value}</span>
          </ProgressRing>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between">
            <div className="ios-title">Health Score</div>
            <div className="ios-sub ios-tertiary">/100</div>
          </div>
          <div className="mt-2">
            <MiniSparkline data={points} />
          </div>
          <div className="mt-1 flex items-center justify-between">
            <div className="ios-sub ios-muted">{status}</div>
            {lastScan ? (
              <div className="ios-caption ios-tertiary">Last scan: {lastScan}</div>
            ) : null}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}



