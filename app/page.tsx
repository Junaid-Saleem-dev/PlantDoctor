import { Navbar } from "@/components/navbar";
import { Droplets, SunMedium, Waves, Leaf } from "lucide-react";
import { mockPlants } from "@/lib/mock";
import { HealthAreaChart } from "@/components/charts/HealthAreaChart";
import { HydrationSpline } from "@/components/charts/HydrationSpline";
import { SunlightArea } from "@/components/charts/SunlightArea";
import { WateringTimeline } from "@/components/charts/WateringTimeline";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { HealthSplitCard } from "@/components/dashboard/HealthSplitCard";
import { AnimatedGradientBackground } from "@/components/ambient/AnimatedGradientBackground";
import { PlantsCarousel } from "@/components/dashboard/PlantsCarousel";

export default function Home() {
  const plants = mockPlants;
  const healthAvg = Math.round(plants.reduce((a, p) => a + p.healthScore, 0) / plants.length);
  const hydrationAvg = Math.round(plants.reduce((a, p) => a + p.hydration, 0) / plants.length);
  const sunlightAvg = Math.round(plants.reduce((a, p) => a + p.sunlight, 0) / plants.length);

  return (
    <div className="pb-28">
      <Navbar />
      <main className="mx-auto mt-6 w-full max-w-6xl px-4 md:px-6">
        <AnimatedGradientBackground />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          <div className="col-span-2 md:col-span-2">
            <HealthSplitCard value={healthAvg} history={plants[0].healthHistory ?? []} lastScan="2d ago" />
          </div>
          <MetricCard title="Hydration" value={`${hydrationAvg}%`} icon={<Droplets className="h-4 w-4" />} accentClass="bg-(--pd-aqua)" />
          <MetricCard title="Sunlight" value={`${sunlightAvg}%`} icon={<SunMedium className="h-4 w-4" />} accentClass="bg-(--pd-gold)" />
          <MetricCard title="Watering" value={"Every 7d"} icon={<Waves className="h-4 w-4" />} accentClass="bg-(--pd-purple)" />
          <MetricCard title="Plants" value={plants.length} icon={<Leaf className="h-4 w-4" />} accentClass="bg-white/60" />
        </div>

        {/* Primary actions available in navbar/bottom nav; keep dashboard focused on insights. */}

        <section className="mt-8">
          <h2 className="mb-3 ios-title ios-muted">Trends</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="glass dark:glass-dark p-4">
              <div className="mb-2 text-xs text-muted-foreground">Health Score (30d)</div>
              <HealthAreaChart data={plants[0].healthHistory ?? []} />
            </div>
            <div className="glass dark:glass-dark p-4">
              <div className="mb-2 text-xs text-muted-foreground">Hydration (7d)</div>
              <HydrationSpline data={plants[0].hydrationHistory ?? []} />
            </div>
            <div className="glass dark:glass-dark p-4">
              <div className="mb-2 text-xs text-muted-foreground">Sunlight (weekly avg)</div>
              <SunlightArea data={[{label:"Mon",value:5},{label:"Tue",value:6},{label:"Wed",value:4},{label:"Thu",value:7},{label:"Fri",value:6},{label:"Sat",value:8},{label:"Sun",value:5}]} />
            </div>
          </div>
        </section>

        <h2 className="mt-8 mb-3 ios-title ios-muted">My Plants</h2>
        {plants.length === 0 ? (
          <div className="glass dark:glass-dark p-10 text-center text-sm text-muted-foreground">No plants yet. Use Scan or Add Plant to get started.</div>
        ) : (
          <PlantsCarousel plants={plants} />
        )}
      </main>
    </div>
  );
}
