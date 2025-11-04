import { Leaf } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="neumorph grid h-9 w-9 place-items-center rounded-2xl bg-white/70 dark:bg-white/10 backdrop-blur">
        <Leaf className="h-5 w-5 text-(--pd-health) dark:text-white" />
      </div>
      <span className="ios-title-lg">Plant Doctor</span>
    </div>
  );
}


