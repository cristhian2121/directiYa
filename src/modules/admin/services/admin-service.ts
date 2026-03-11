import { mockLeadRepository } from "@/modules/leads/repositories/mock-lead-repository";
import type { AdminLeadSchema } from "@/modules/admin/services/admin-schema";

export const adminService = {
  async createLead(input: AdminLeadSchema) {
    return mockLeadRepository.create(input);
  },
};
