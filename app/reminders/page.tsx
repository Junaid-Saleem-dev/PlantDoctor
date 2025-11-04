"use client";

import { Navbar } from "@/components/navbar";
import { useRemindersStore } from "@/stores/useRemindersStore";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";

export default function RemindersPage() {
  const { reminders, toggle } = useRemindersStore();

  return (
    <div className="pb-24">
      <Navbar />
      <main className="mx-auto mt-6 w-full max-w-4xl px-4 md:px-6">
        <GlassCard className="p-6">
          <div className="text-sm text-muted-foreground">Upcoming</div>
          {reminders.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">
              No reminders yet. They will appear here after you add plants.
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              {reminders.map((r) => (
                <div key={r.id} className="flex items-center justify-between rounded-2xl border p-4">
                  <div>
                    <div className="text-sm font-medium">{r.type}</div>
                    <div className="text-xs text-muted-foreground">{new Date(r.dueAt).toLocaleString()}</div>
                  </div>
                  <Button variant={r.done ? "secondary" : "default"} className="rounded-full" onClick={() => toggle(r.id)}>
                    {r.done ? "Done" : "Mark Done"}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </main>
    </div>
  );
}


