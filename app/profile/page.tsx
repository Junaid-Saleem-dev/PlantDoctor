"use client";

import { Navbar } from "@/components/navbar";
import { GlassCard } from "@/components/ui/glass-card";
import { ThemeToggle } from "@/components/theme-toggle";

export default function ProfilePage() {
  return (
    <div className="pb-24">
      <Navbar />
      <main className="mx-auto mt-6 w-full max-w-4xl px-4 md:px-6">
        <GlassCard className="flex items-center justify-between p-6">
          <div>
            <div className="text-sm text-muted-foreground">Theme</div>
            <div className="text-base font-medium">Appearance</div>
          </div>
          <ThemeToggle />
        </GlassCard>
      </main>
    </div>
  );
}


