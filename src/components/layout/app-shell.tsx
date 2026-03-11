"use client";

import { useLocale } from "next-intl";

import { BrandMark } from "@/components/layout/brand-mark";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { PrimaryNav } from "@/components/layout/primary-nav";
import { Badge } from "@/components/ui/badge";
import { useSessionStore } from "@/modules/auth/store/session-store";
import { usePlatformStore } from "@/modules/shared/store/platform-store";
import type { UserRole } from "@/modules/shared/types";

type AppShellProps = {
  children: React.ReactNode;
  title: string;
  description: string;
};

export function AppShell({ children, title, description }: AppShellProps) {
  const locale = useLocale();
  const currentUserId = useSessionStore((state) => state.currentUserId);
  const users = usePlatformStore((state) => state.users);
  const currentUser = users.find((user) => user.id === currentUserId);
  const resolvedRole: UserRole | undefined = currentUser?.role;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-primary/10 bg-white/85 backdrop-blur-lg">
        <div className="section-shell flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <BrandMark locale={locale} />
            {resolvedRole === "admin" ? <Badge variant="highlight">Admin</Badge> : null}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PrimaryNav role={resolvedRole} variant="app" />
            <LocaleSwitcher />
          </div>
        </div>
      </header>
      <main className="section-shell py-10">
        <div className="mb-8 flex flex-col gap-3">
          <span className="eyebrow">Direct Ya Workspace</span>
          <h1 className="heading-display text-4xl font-extrabold text-primary">
            {title}
          </h1>
          <p className="max-w-3xl text-lg text-muted">{description}</p>
        </div>
        {children}
      </main>
    </div>
  );
}
