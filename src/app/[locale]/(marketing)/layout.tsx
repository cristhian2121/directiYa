import { getLocale } from "next-intl/server";

import { BrandMark } from "@/components/layout/brand-mark";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { MarketingFooter } from "@/components/layout/marketing-footer";
import { PrimaryNav } from "@/components/layout/primary-nav";

export default async function MarketingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();

  return (
    <div className="min-h-screen">
      <header className="border-b border-primary/10 bg-white/80 backdrop-blur-lg">
        <div className="section-shell flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between">
          <BrandMark locale={locale} />
          <div className="flex flex-wrap items-center gap-3">
            <PrimaryNav variant="marketing" />
            <LocaleSwitcher />
          </div>
        </div>
      </header>
      <main>{children}</main>
      <MarketingFooter locale={locale} />
    </div>
  );
}
