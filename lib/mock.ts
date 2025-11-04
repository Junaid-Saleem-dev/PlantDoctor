import { Plant, Reminder } from "@/lib/types";

export const mockPlants: Plant[] = [
  {
    id: "1",
    name: "Monstera Deliciosa",
    imageUrl: "/plants/monstera.svg",
    healthScore: 86,
    hydration: 62,
    sunlight: 74,
    wateringCadenceDays: 7,
    nextWatering: "2 days",
    status: "Healthy",
    history: [
      { id: "d1", type: "Healthy", confidence: 0.92, date: new Date().toISOString() },
    ],
    healthHistory: Array.from({ length: 30 }).map((_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 3600 * 1000).toISOString(),
      value: 75 + Math.round(Math.sin(i / 5) * 8) + (i % 3 === 0 ? 2 : 0),
    })),
    hydrationHistory: Array.from({ length: 7 }).map((_, i) => ({
      date: new Date(Date.now() - (6 - i) * 24 * 3600 * 1000).toISOString(),
      value: 45 + Math.round(Math.cos(i / 2) * 10),
    })),
  },
  {
    id: "2",
    name: "Fiddle Leaf Fig",
    imageUrl: "/plants/fiddle.svg",
    healthScore: 72,
    hydration: 48,
    sunlight: 58,
    wateringCadenceDays: 10,
    nextWatering: "Tomorrow",
    status: "Needs Care",
    history: [
      { id: "d2", type: "Overwatering", confidence: 0.64, date: new Date().toISOString(), notes: "Reduce frequency" },
    ],
    healthHistory: Array.from({ length: 30 }).map((_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 3600 * 1000).toISOString(),
      value: 62 + Math.round(Math.sin(i / 4) * 6) - (i % 4 === 0 ? 3 : 0),
    })),
    hydrationHistory: Array.from({ length: 7 }).map((_, i) => ({
      date: new Date(Date.now() - (6 - i) * 24 * 3600 * 1000).toISOString(),
      value: 40 + Math.round(Math.cos(i / 2) * 12),
    })),
  },
];

export const mockReminders: Reminder[] = [
  {
    id: "r1",
    plantId: "1",
    type: "Water",
    dueAt: new Date(Date.now() + 36 * 3600 * 1000).toISOString(),
    done: false,
  },
  {
    id: "r2",
    plantId: "2",
    type: "Fertilize",
    dueAt: new Date(Date.now() + 4 * 24 * 3600 * 1000).toISOString(),
    done: false,
  },
];


