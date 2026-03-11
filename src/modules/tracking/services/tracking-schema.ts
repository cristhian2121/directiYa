import { z } from "zod";

export const trackingSchema = z.object({
  purchaseId: z.string().min(1),
  contactStatus: z.enum([
    "not_attempted",
    "attempted",
    "contacted",
    "no_answer",
  ]),
  outcomeStatus: z.enum(["unknown", "won", "lost"]),
  notes: z.string().max(500),
});

export type TrackingSchema = z.infer<typeof trackingSchema>;
