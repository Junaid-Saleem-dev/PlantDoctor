"use client";

import { useMemo, useState } from "react";
import { Plant } from "@/lib/types";
import { PlantCard } from "@/components/plant-card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type ViewMode = "grid" | "list";

export function PlantsBrowser({ plants }: { plants: Plant[] }) {
  const [view, setView] = useState<ViewMode>("grid");
  const [status, setStatus] = useState<"all" | "Healthy" | "Needs Care">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const base = plants.filter((p) => {
      if (status !== "all" && p.status !== status) return false;
      if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
    // Attention-first ordering: Needs Care before Healthy, then by nextWatering (rough heuristic)
    return base.sort((a, b) => {
      if (a.status !== b.status) return a.status === "Needs Care" ? -1 : 1;
      return a.nextWatering.localeCompare(b.nextWatering);
    });
  }, [plants, status, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-2">
          <Tabs value={status} onValueChange={(v) => setStatus(v as any)}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="Healthy">Healthy</TabsTrigger>
              <TabsTrigger value="Needs Care">Needs Care</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="flex items-center gap-2">
          <Input placeholder="Search plants" value={query} onChange={(e) => setQuery(e.target.value)} className="w-56" />
          <Tabs value={view} onValueChange={(v) => setView(v as ViewMode)}>
            <TabsList>
              <TabsTrigger value="grid">Grid</TabsTrigger>
              <TabsTrigger value="list">List</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass dark:glass-dark p-10 text-center text-sm text-muted-foreground">No plants match your filters.</div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {filtered.map((p) => (
            <PlantCard key={p.id} id={p.id} name={p.name} imageUrl={p.imageUrl} nextWatering={p.nextWatering} status={p.status} />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((p) => (
            <a key={p.id} href={`/plants/${p.id}`} className="glass dark:glass-dark tap flex items-center gap-4 p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.imageUrl} alt={p.name} className="h-16 w-20 rounded-lg object-cover" />
              <div className="flex-1">
                <div className="font-medium">{p.name}</div>
                <div className="text-xs text-muted-foreground">Next watering: {p.nextWatering}</div>
              </div>
              <div className="text-xs text-muted-foreground">{p.status}</div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}


