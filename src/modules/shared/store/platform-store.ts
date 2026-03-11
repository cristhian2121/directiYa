import { create } from "zustand";
import { persist } from "zustand/middleware";

import { seedLeads } from "@/data/seeds/leads";
import { seedUsers } from "@/data/seeds/users";
import type {
  ContactReport,
  LeadRecord,
  Purchase,
  UserRecord,
} from "@/modules/shared/types";

type PlatformState = {
  users: UserRecord[];
  leads: LeadRecord[];
  purchases: Purchase[];
  reports: ContactReport[];
  hasHydrated: boolean;
  setHydrated: (hasHydrated: boolean) => void;
  addUser: (user: UserRecord) => void;
  updateUser: (userId: string, updater: (user: UserRecord) => UserRecord) => void;
  addLead: (lead: LeadRecord) => void;
  updateLead: (leadId: string, updater: (lead: LeadRecord) => LeadRecord) => void;
  addPurchase: (purchase: Purchase) => void;
  upsertReport: (report: ContactReport) => void;
};

export const usePlatformStore = create<PlatformState>()(
  persist(
    (set) => ({
      users: seedUsers,
      leads: seedLeads,
      purchases: [],
      reports: [],
      hasHydrated: false,
      setHydrated: (hasHydrated) => set({ hasHydrated }),
      addUser: (user) => set((state) => ({ users: [...state.users, user] })),
      updateUser: (userId, updater) =>
        set((state) => ({
          users: state.users.map((user) =>
            user.id === userId ? updater(user) : user,
          ),
        })),
      addLead: (lead) => set((state) => ({ leads: [lead, ...state.leads] })),
      updateLead: (leadId, updater) =>
        set((state) => ({
          leads: state.leads.map((lead) =>
            lead.id === leadId ? updater(lead) : lead,
          ),
        })),
      addPurchase: (purchase) =>
        set((state) => ({ purchases: [purchase, ...state.purchases] })),
      upsertReport: (report) =>
        set((state) => ({
          reports: state.reports.some((item) => item.id === report.id)
            ? state.reports.map((item) => (item.id === report.id ? report : item))
            : [report, ...state.reports],
        })),
    }),
    {
      name: "direct-ya-platform",
      partialize: (state) => ({
        users: state.users,
        leads: state.leads,
        purchases: state.purchases,
        reports: state.reports,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);
