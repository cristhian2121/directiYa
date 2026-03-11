import { AppShell } from "@/components/layout/app-shell";
import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { SuggestedLeadsPanel } from "@/components/dashboard/suggested-leads-panel";
import { ProtectedRoute } from "@/modules/auth/components/protected-route";

export default function DashboardPage() {
  return (
    <ProtectedRoute roles={["professional", "admin"]}>
      <AppShell
        title="Dashboard profesional"
        description="Visualiza tu saldo, compras y sugerencias de leads segun tu perfil."
      >
        <DashboardOverview />
        <SuggestedLeadsPanel />
      </AppShell>
    </ProtectedRoute>
  );
}
