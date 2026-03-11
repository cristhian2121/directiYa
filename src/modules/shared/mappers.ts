import { cityCatalog } from "@/data/catalogs/cities";
import { tradeCatalog } from "@/data/catalogs/trades";

import type {
  Lead,
  LeadPreview,
  LeadRecord,
  Locale,
  UserRecord,
  UserProfile,
} from "./types";

export function toLead(record: LeadRecord, locale: Locale): Lead {
  return {
    id: record.id,
    slug: record.slug,
    title: record.titleByLocale[locale],
    categoryId: record.categoryId,
    cityId: record.cityId,
    zoneLabel: record.zoneLabelByLocale[locale],
    description: record.descriptionByLocale[locale],
    contactName: record.contactName,
    phone: record.phone,
    priceCents: record.priceCents,
    verified: record.verified,
    premium: record.premium,
    maxSales: record.maxSales,
    salesCount: record.salesCount,
    status: record.status,
    createdAt: record.createdAt,
  };
}

export function toLeadPreview(
  record: LeadRecord,
  locale: Locale,
  unlocked = false,
): LeadPreview {
  const { contactName: _contactName, phone: _phone, ...lead } = toLead(record, locale);

  return {
    ...lead,
    isUnlocked: unlocked,
  };
}

export function sanitizeUser(user: UserRecord): UserProfile {
  return {
    id: user.id,
    role: user.role,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    tradeIds: user.tradeIds,
    cityId: user.cityId,
    balanceCents: user.balanceCents,
    verified: user.verified,
  };
}

export function getTradeLabel(tradeId: string, locale: Locale) {
  return tradeCatalog.find((trade) => trade.id === tradeId)?.label[locale] ?? tradeId;
}

export function getCityLabel(cityId: string, locale: Locale) {
  return cityCatalog.find((city) => city.id === cityId)?.label[locale] ?? cityId;
}
