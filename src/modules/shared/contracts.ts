import type {
  CatalogFilters,
  ContactReport,
  CreateLeadInput,
  Lead,
  LeadPreview,
  Locale,
  LoginInput,
  Purchase,
  RegisterUserInput,
  UserProfile,
} from "./types";

export interface LeadRepository {
  list(filters: CatalogFilters, viewerId?: string, locale?: Locale): Promise<LeadPreview[]>;
  getById(id: string, viewerId?: string, locale?: Locale): Promise<Lead | LeadPreview | null>;
  create(input: CreateLeadInput): Promise<Lead>;
  incrementSales(leadId: string): Promise<void>;
}

export interface PurchaseRepository {
  create(input: Omit<Purchase, "id" | "purchasedAt">): Promise<Purchase>;
  listByProfessional(userId: string): Promise<Purchase[]>;
  hasPurchased(userId: string, leadId: string): Promise<boolean>;
  getById(id: string): Promise<Purchase | null>;
}

export interface TrackingRepository {
  upsert(report: Omit<ContactReport, "id" | "updatedAt"> & { id?: string }): Promise<ContactReport>;
  getByPurchase(purchaseId: string): Promise<ContactReport | null>;
}

export interface AuthRepository {
  register(input: RegisterUserInput): Promise<UserProfile>;
  login(input: LoginInput): Promise<UserProfile | null>;
  getSession(): Promise<UserProfile | null>;
  logout(): Promise<void>;
}
