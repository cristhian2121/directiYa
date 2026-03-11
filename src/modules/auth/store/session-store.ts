import { create } from "zustand";
import { persist } from "zustand/middleware";

type SessionState = {
  currentUserId: string | null;
  hasHydrated: boolean;
  setHydrated: (hasHydrated: boolean) => void;
  setCurrentUserId: (userId: string) => void;
  clearSession: () => void;
};

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      currentUserId: null,
      hasHydrated: false,
      setHydrated: (hasHydrated) => set({ hasHydrated }),
      setCurrentUserId: (currentUserId) => set({ currentUserId }),
      clearSession: () => set({ currentUserId: null }),
    }),
    {
      name: "direct-ya-session",
      partialize: (state) => ({ currentUserId: state.currentUserId }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);
