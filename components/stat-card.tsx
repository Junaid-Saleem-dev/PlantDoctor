import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils";

export function StatCard({
  title,
  value,
  suffix,
  icon,
  className,
  children,
}: {
  title: string;
  value: string | number;
  suffix?: string;
  icon?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <GlassCard className={cn("relative p-5", className)}>
      <div className="absolute -inset-6 -z-10">
        <div className="glow h-full w-full rounded-[3rem] bg-[color:var(--pd-secondary)]/30" />
      </div>
      <div className="flex items-start justify-between">
        <div className="text-xs text-muted-foreground">{title}</div>
        <div className="text-muted-foreground/70">{icon}</div>
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <div className="text-3xl font-semibold text-[color:var(--pd-primary)] md:text-4xl">{value}</div>
        {suffix ? <div className="text-xs text-muted-foreground md:text-sm">{suffix}</div> : null}
      </div>
      {children}
    </GlassCard>
  );
}


