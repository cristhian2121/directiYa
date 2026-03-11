import { AppShell } from "@/components/layout/app-shell";
import { AdminLeadTable } from "@/components/forms/admin-lead-table";
import { ProtectedRoute } from "@/modules/auth/components/protected-route";

export default function AdminPage() {
  return (
    <ProtectedRoute roles={["admin"]}>
      <AppShell
        title="Panel administrativo"
        description="Supervisa el inventario de leads publicados y el nivel de ventas por oportunidad."
      >
        <AdminLeadTable />
      </AppShell>
    </ProtectedRoute>
  );
}
