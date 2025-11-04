"use client";

import { create } from "zustand";
import { Reminder } from "@/lib/types";
import { mockReminders } from "@/lib/mock";

interface RemindersState {
  reminders: Reminder[];
  toggle: (id: string) => void;
}

export const useRemindersStore = create<RemindersState>((set, get) => ({
  reminders: mockReminders,
  toggle: (id) =>
    set({
      reminders: get().reminders.map((r) =>
        r.id === id ? { ...r, done: !r.done } : r
      ),
    }),
}));



