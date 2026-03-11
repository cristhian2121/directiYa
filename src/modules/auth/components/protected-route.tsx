"use client";

import { useEffect } from "react";

import { useLocale } from "next-intl";

import { useRouter } from "@/i18n/navigation";
import { useSessionStore } from "@/modules/auth/store/session-store";
import { usePlatformStore } from "@/modules/shared/store/platform-store";
import type { UserRole } from "@/modules/shared/types";

type ProtectedRouteProps = {
  children: React.ReactNode;
  roles?: UserRole[];
};

export function ProtectedRoute({ children, roles }: ProtectedRouteProps) {
  const locale = useLocale();
  const router = useRouter();
  const currentUserId = useSessionStore((state) => state.currentUserId);
  const sessionHydrated = useSessionStore((state) => state.hasHydrated);
  const platformHydrated = usePlatformStore((state) => state.hasHydrated);
  const users = usePlatformStore((state) => state.users);

  const currentUser = users.find((item) => item.id === currentUserId);

  useEffect(() => {
    if (!sessionHydrated || !platformHydrated) {
      return;
    }

    if (!currentUser) {
      router.replace("/ingresar", { locale });
      return;
    }

    if (roles && !roles.includes(currentUser.role)) {
      router.replace("/dashboard", { locale });
    }
  }, [currentUser, locale, platformHydrated, roles, router, sessionHydrated]);

  if (!sessionHydrated || !platformHydrated) {
    return (
      <div className="section-shell py-16">
        <div className="card-shell p-6 text-sm text-slate-500">Cargando entorno...</div>
      </div>
    );
  }

  if (!currentUser) {
    return null;
  }

  if (roles && !roles.includes(currentUser.role)) {
    return null;
  }

  return <>{children}</>;
}
