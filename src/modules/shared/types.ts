export type Locale = "es" | "en";
export type UserRole = "professional" | "admin";

export type LocalizedString = Record<Locale, string>;

export type TradeCategory = {
  id: string;
  slug: string;
  name: string;
};

export type City = {
  id: string;
  slug: string;
  name: string;
  region: string;
};

export type UserProfile = {
  id: string;
  role: UserRole;
  fullName: string;
  email: string;
  phone: string;
  tradeIds: string[];
  cityId: string;
  balanceCents: number;
  verified: boolean;
};

export type UserRecord = UserProfile & {
  password: string;
};

export type Lead = {
  id: string;
  slug: string;
  title: string;
  categoryId: string;
  cityId: string;
  zoneLabel: string;
  description: string;
  contactName: string;
  phone: string;
  priceCents: number;
  verified: boolean;
  premium: boolean;
  maxSales: 3;
  salesCount: number;
  status: "draft" | "published" | "sold_out";
  createdAt: string;
};

export type LeadRecord = Omit<Lead, "title" | "description" | "zoneLabel"> & {
  titleByLocale: LocalizedString;
  zoneLabelByLocale: LocalizedString;
  descriptionByLocale: LocalizedString;
};

export type LeadPreview = Omit<Lead, "contactName" | "phone"> & {
  isUnlocked: boolean;
};

export type Purchase = {
  id: string;
  leadId: string;
  professionalId: string;
  amountCents: number;
  purchasedAt: string;
};

export type ContactStatus =
  | "not_attempted"
  | "attempted"
  | "contacted"
  | "no_answer";

export type OutcomeStatus = "unknown" | "won" | "lost";

export type ContactReport = {
  id: string;
  purchaseId: string;
  contactStatus: ContactStatus;
  outcomeStatus: OutcomeStatus;
  notes: string;
  updatedAt: string;
};

export type CatalogFilters = {
  trade?: string;
  city?: string;
  verified?: boolean;
  premium?: boolean;
  sort?: "recent" | "price_asc" | "price_desc";
};

export type CreateLeadInput = {
  titleEs: string;
  titleEn: string;
  categoryId: string;
  cityId: string;
  zoneEs: string;
  zoneEn: string;
  descriptionEs: string;
  descriptionEn: string;
  contactName: string;
  phone: string;
  priceCents: number;
  verified: boolean;
  premium: boolean;
  status: "draft" | "published";
};

export type RegisterUserInput = {
  fullName: string;
  email: string;
  password: string;
  phone: string;
  tradeIds: string[];
  cityId: string;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type PurchaseAttemptResult =
  | { ok: true; purchase: Purchase }
  | {
      ok: false;
      reason: "insufficient_balance" | "sold_out" | "already_purchased";
    };
