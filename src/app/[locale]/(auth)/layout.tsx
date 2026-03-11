import { getLocale } from "next-intl/server";

import { BrandMark } from "@/components/layout/brand-mark";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";

export default async function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();

  return (
    <div className="min-h-screen">
      <header className="section-shell flex items-center justify-between py-6">
        <BrandMark locale={locale} />
        <LocaleSwitcher />
      </header>
      <main className="section-shell py-10">{children}</main>
    </div>
  );
}
