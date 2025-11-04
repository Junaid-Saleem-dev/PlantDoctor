import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface PlantCardProps {
  id: string;
  name: string;
  imageUrl: string;
  nextWatering: string;
  status: "Healthy" | "Needs Care";
}

export function PlantCard({ id, name, imageUrl, nextWatering, status }: PlantCardProps) {
  const healthy = status === "Healthy";
  return (
    <Link href={`/plants/${id}`} className="group block tap">
      <div className={cn("glass dark:glass-dark overflow-hidden")}> 
        <div className="relative aspect-[4/3]">
          <Image src={imageUrl} alt={name} fill className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
        </div>
          <div className="flex items-center justify-between p-4">
          <div>
            <div className="ios-title">{name}</div>
            <div className="ios-caption ios-tertiary">Water in {nextWatering}</div>
          </div>
          <Badge variant={healthy ? "secondary" : "destructive"}>{status}</Badge>
        </div>
      </div>
    </Link>
  );
}


