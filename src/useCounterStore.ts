import { create } from "zustand";

// 1. State və funksiyaların (Actions) tiplərini təyin edirik (TypeScript)
interface CounterState {
    count: number;
    darkMode: boolean;
    increment: () => void;
    decrement: () => void;
    reset: () => void;
    toggleTheme: () => void;
}

// 2. Store yaradırıq (Redux-dakı slice + store ikisi bir yerdə!)
export const useCounterStore = create<CounterState>((set) => ({
 // Başlanğıc dəyərlər (initialState)
count: 0,
darkMode: false,

// Funksiyalar (Actions) - 'set' state-i yeniləyir
increment: () => set((state) => ({ count: state.count + 1 })),
decrement: () => set((state) => ({ count: state.count - 1})),
reset: () => set({ count: 0 }),
toggleTheme: () => set((state) => ({ darkMode: !state.darkMode })),
}));