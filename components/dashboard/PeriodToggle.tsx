"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type Period = "day" | "week" | "month";

export function PeriodToggle({ value, onChange }: { value?: Period; onChange?: (p: Period) => void }) {
  const [local, setLocal] = useState<Period>(value ?? "month");
  const set = (p: Period) => {
    setLocal(p);
    onChange?.(p);
  };
  const btn = (p: Period) => (
    <button
      onClick={() => set(p)}
      className={cn(
        "rounded-full px-3 py-1 text-xs transition-colors",
        local === p ? "bg-[color:var(--pd-primary)] text-white" : "bg-white/10 text-foreground hover:bg-white/20"
      )}
    >
      {p}
    </button>
  );
  return (
    <div className="glass dark:glass-dark inline-flex items-center gap-2 rounded-full p-1">
      {btn("day")} {btn("week")} {btn("month")}
    </div>
  );
}



