"use client";

import Link from "next/link";
import { Home, Leaf, ScanLine, User, Bell } from "lucide-react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export function BottomNav() {
  const pathname = usePathname();
  const item = (href: string, icon: React.ReactNode, label: string) => {
    const active = pathname === href || pathname?.startsWith(href + "/");
    return (
      <Link
        href={href}
        className={clsx(
          "flex flex-1 flex-col items-center gap-1 py-3 text-xs",
          active ? "text-foreground font-medium" : "text-muted-foreground"
        )}
        aria-current={active ? "page" : undefined}
      >
        {icon}
        <span className="ios-caption">{label}</span>
        {active ? <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-(--pd-purple)" /> : <span className="mt-0.5 h-1.5 w-1.5" />}
      </Link>
    );
  };

  return (
    <nav className="fixed inset-x-0 bottom-3 z-50 mx-auto w-full max-w-md px-4">
      <div className="glass dark:glass-dark inner-shadow grid grid-cols-5 items-center rounded-full px-2">
        {item("/", <Home className="h-5 w-5" />, "Home")}
        {item("/plants", <Leaf className="h-5 w-5" />, "My Plants")}
        <Link
          href="/scan"
          className="-mt-5 grid place-items-center"
          aria-label="Scan"
        >
          <div className="neumorph grid h-14 w-14 place-items-center rounded-full bg-neutral-900/90 text-white ring-1 ring-(--pd-purple)/40 shadow-[0_10px_30px_rgba(0,0,0,0.45)] tap">
            <ScanLine className="h-6 w-6" />
          </div>
        </Link>
        {item("/reminders", <Bell className="h-5 w-5" />, "Remind")}
        {item("/profile", <User className="h-5 w-5" />, "Profile")}
      </div>
    </nav>
  );
}


