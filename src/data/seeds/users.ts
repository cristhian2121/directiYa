import type { UserRecord } from "@/modules/shared/types";

export const seedUsers: UserRecord[] = [
  {
    id: "user-admin-1",
    role: "admin",
    fullName: "Laura Admin",
    email: "admin@directya.com",
    phone: "+57 300 000 0000",
    tradeIds: ["trade-painting", "trade-electric"],
    cityId: "city-bogota",
    balanceCents: 500000,
    verified: true,
    password: "Admin123!",
  },
  {
    id: "user-pro-1",
    role: "professional",
    fullName: "Diego Herrera",
    email: "pro@directya.com",
    phone: "+57 301 888 1200",
    tradeIds: ["trade-painting", "trade-carpentry"],
    cityId: "city-bogota",
    balanceCents: 220000,
    verified: true,
    password: "Pro12345!",
  },
];
