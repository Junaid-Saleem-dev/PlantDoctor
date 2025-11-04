import { notFound } from "next/navigation";
import Image from "next/image";
import { ProgressRing } from "@/components/ui/progress-ring";
import { GlassCard } from "@/components/ui/glass-card";
import { Navbar } from "@/components/navbar";
import { mockPlants } from "@/lib/mock";
import { HealthAreaChart } from "@/components/charts/HealthAreaChart";
import { HydrationSpline } from "@/components/charts/HydrationSpline";

export default function PlantDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  // Server component: read from mock data directly
  const plant = mockPlants.find((p) => p.id === id);
  if (!plant) return notFound();

  return (
    <div className="pb-24">
      <Navbar />
      <header className="mx-auto mt-4 w-full max-w-6xl px-4 md:px-6">
        <div className="relative h-56 w-full overflow-hidden rounded-3xl">
          <Image src={plant.imageUrl} alt={plant.name} fill className="object-cover" />
        </div>
        <h1 className="mt-4 text-2xl font-semibold">{plant.name}</h1>
      </header>

      <main className="mx-auto mt-4 grid w-full max-w-6xl grid-cols-1 gap-4 px-4 md:grid-cols-3 md:px-6">
        <GlassCard className="col-span-1 flex flex-col items-center justify-center p-6">
          <ProgressRing value={plant.healthScore}>{plant.healthScore}</ProgressRing>
          <div className="mt-2 text-sm text-muted-foreground">Health Score</div>
        </GlassCard>
        <GlassCard className="col-span-1 p-6">
          <div className="text-sm text-muted-foreground">Hydration</div>
          <div className="mt-2 text-3xl font-semibold text-[color:var(--pd-primary)]">{plant.hydration}%</div>
          <div className="mt-4 text-sm text-muted-foreground">Sunlight</div>
          <div className="mt-2 text-3xl font-semibold text-[color:var(--pd-primary)]">{plant.sunlight}%</div>
        </GlassCard>
        <GlassCard className="col-span-1 p-6">
          <div className="text-sm text-muted-foreground">Watering cadence</div>
          <div className="mt-2 text-3xl font-semibold text-[color:var(--pd-primary)]">Every {plant.wateringCadenceDays} days</div>
          <div className="mt-4 text-sm text-muted-foreground">Next watering</div>
          <div className="mt-2 text-lg">{plant.nextWatering}</div>
        </GlassCard>

        <GlassCard className="col-span-1 md:col-span-3 p-6">
          <div className="text-sm font-medium text-muted-foreground">Diagnosis history</div>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {plant.history.map((d) => (
              <div key={d.id} className="glass dark:glass-dark inner-shadow p-4">
                <div className="text-sm text-muted-foreground">{new Date(d.date).toLocaleDateString()}</div>
                <div className="mt-1 text-base font-semibold">{d.type}</div>
                <div className="text-xs text-muted-foreground">Confidence {(d.confidence * 100).toFixed(0)}%</div>
                {d.notes ? <div className="mt-2 text-sm">{d.notes}</div> : null}
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="col-span-1 md:col-span-2 p-6">
          <div className="text-sm text-muted-foreground">Health trend (30d)</div>
          <div className="mt-2">
            <HealthAreaChart data={plant.healthHistory ?? []} />
          </div>
        </GlassCard>
        <GlassCard className="col-span-1 p-6">
          <div className="text-sm text-muted-foreground">Hydration (7d)</div>
          <div className="mt-2">
            <HydrationSpline data={plant.hydrationHistory ?? []} />
          </div>
        </GlassCard>
      </main>
    </div>
  );
}


