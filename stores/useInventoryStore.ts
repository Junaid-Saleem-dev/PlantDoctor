import { create } from "zustand";
import { InventoryItem } from "@/lib/types";

interface InventoryState {
  items: InventoryItem[];
  addItem: (item: Omit<InventoryItem, "id">) => void;
  updateItem: (id: string, updates: Partial<InventoryItem>) => void;
  removeItem: (id: string) => void;
  getItem: (id: string) => InventoryItem | undefined;
  hasItem: (name: string) => boolean;
}

export const useInventoryStore = create<InventoryState>((set, get) => ({
  items: [],
  addItem: (item) => {
    const newItem: InventoryItem = {
      ...item,
      id: `inv-${Date.now()}`,
    };
    set((state) => ({ items: [...state.items, newItem] }));
  },
  updateItem: (id, updates) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    }));
  },
  removeItem: (id) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    }));
  },
  getItem: (id) => {
    return get().items.find((item) => item.id === id);
  },
  hasItem: (name) => {
    return get().items.some(
      (item) => item.name.toLowerCase() === name.toLowerCase()
    );
  },
}));

