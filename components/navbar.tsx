import { ThemeToggle } from "@/components/theme-toggle";
import { Logo } from "@/components/logo";

export function Navbar() {
  return (
    <div className="sticky top-3 z-50 mx-auto w-full max-w-5xl px-4">
      <div className="glass dark:glass-dark inner-shadow flex items-center justify-between px-4 py-3">
        <Logo />
        <ThemeToggle />
      </div>
    </div>
  );
}



