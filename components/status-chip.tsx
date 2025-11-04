import { Badge } from "@/components/ui/badge";

export function StatusChip({ status }: { status: "Healthy" | "Needs Care" }) {
  const healthy = status === "Healthy";
  return (
    <Badge className={healthy ? "bg-[color:var(--pd-secondary)]/60 text-foreground" : "bg-red-500/80 text-white dark:bg-red-400/80"}>
      {status}
    </Badge>
  );
}


