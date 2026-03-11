import { z } from "zod";

export const adminLeadSchema = z.object({
  titleEs: z.string().min(6),
  titleEn: z.string().min(6),
  categoryId: z.string().min(1),
  cityId: z.string().min(1),
  zoneEs: z.string().min(3),
  zoneEn: z.string().min(3),
  descriptionEs: z.string().min(12),
  descriptionEn: z.string().min(12),
  contactName: z.string().min(3),
  phone: z.string().min(7),
  priceCents: z.number().int().min(1000),
  verified: z.boolean(),
  premium: z.boolean(),
  status: z.enum(["draft", "published"]),
});

export type AdminLeadSchema = z.infer<typeof adminLeadSchema>;
