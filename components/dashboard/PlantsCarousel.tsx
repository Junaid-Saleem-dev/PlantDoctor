"use client";

import { PlantCard } from "@/components/plant-card";
import { Plant } from "@/lib/types";

export function PlantsCarousel({ plants }: { plants: Plant[] }) {
  return (
    <div className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none]" style={{ WebkitOverflowScrolling: "touch" }}>
      <div className="flex gap-4 pb-2 [scroll-snap-type:x_mandatory]">
        {plants.map((p) => (
          <div key={p.id} className="w-64 shrink-0 scroll-snap-align-start">
            <PlantCard id={p.id} name={p.name} imageUrl={p.imageUrl} nextWatering={p.nextWatering} status={p.status} />
          </div>
        ))}
      </div>
    </div>
  );
}



