import { AppShell } from "@/components/layout/app-shell";
import { AdminLeadTable } from "@/components/forms/admin-lead-table";
import { ProtectedRoute } from "@/modules/auth/components/protected-route";

export default function AdminLeadsPage() {
  return (
    <ProtectedRoute roles={["admin"]}>
      <AppShell
        title="Inventario de leads"
        description="Lista completa de oportunidades, estado, precio y consumo del limite comercial."
      >
        <AdminLeadTable />
      </AppShell>
    </ProtectedRoute>
  );
}
