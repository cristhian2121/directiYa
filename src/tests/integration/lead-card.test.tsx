import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import { vi } from "vitest";

import enMessages from "@/data/messages/en.json";
import { LeadCard } from "@/components/leads/lead-card";

vi.mock("@/i18n/navigation", () => ({
  Link: ({
    children,
    href,
  }: {
    children: React.ReactNode;
    href: string;
  }) => <a href={href}>{children}</a>,
}));

describe("LeadCard", () => {
  it("renders the lead preview data", () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <LeadCard
          lead={{
            id: "lead-001",
            slug: "apartment-painting",
            title: "Apartment painting project",
            categoryId: "trade-painting",
            cityId: "city-bogota",
            zoneLabel: "Chapinero",
            description: "Client needs an urgent painter for two bedrooms.",
            priceCents: 35000,
            verified: true,
            premium: false,
            maxSales: 3,
            salesCount: 1,
            status: "published",
            createdAt: "2026-03-01T10:00:00.000Z",
            isUnlocked: false,
          }}
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getByText("Apartment painting project")).toBeInTheDocument();
    expect(screen.getByText("Ver detalle")).toBeInTheDocument();
  });
});
