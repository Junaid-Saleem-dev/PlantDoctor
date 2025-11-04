"use client";

import { create } from "zustand";
import { Plant } from "@/lib/types";
import { mockPlants } from "@/lib/mock";

interface PlantsState {
  plants: Plant[];
  getById: (id: string) => Plant | undefined;
}

export const usePlantsStore = create<PlantsState>((set, get) => ({
  plants: mockPlants,
  getById: (id) => get().plants.find((p) => p.id === id),
}));



