import Link from "next/link";
import { cn } from "@/lib/utils";

export function QuickAction({
  href,
  icon,
  label,
  className,
  accentClass,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  className?: string;
  accentClass?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "neumorph glass dark:glass-dark tap flex items-center gap-3 rounded-full px-5 py-4 ring-1 ring-white/10 hover:shadow-[0_10px_30px_rgba(255,255,255,0.08)]",
        className
      )}
    >
      <div className={cn("grid h-9 w-9 place-items-center rounded-full bg-white/20", accentClass)}>
        {icon}
      </div>
      <span className="text-sm font-medium text-foreground">{label}</span>
    </Link>
  );
}


