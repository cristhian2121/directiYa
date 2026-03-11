import { AppShell } from "@/components/layout/app-shell";
import { PurchasesClient } from "@/components/dashboard/purchases-client";
import { ProtectedRoute } from "@/modules/auth/components/protected-route";

export default function PurchasesPage() {
  return (
    <ProtectedRoute roles={["professional", "admin"]}>
      <AppShell
        title="Historial de compras"
        description="Revisa los leads desbloqueados, montos pagados y acceso directo al seguimiento."
      >
        <PurchasesClient />
      </AppShell>
    </ProtectedRoute>
  );
}
