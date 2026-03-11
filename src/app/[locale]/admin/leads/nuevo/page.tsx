import { AppShell } from "@/components/layout/app-shell";
import { AdminLeadForm } from "@/components/forms/admin-lead-form";
import { ProtectedRoute } from "@/modules/auth/components/protected-route";

export default function NewAdminLeadPage() {
  return (
    <ProtectedRoute roles={["admin"]}>
      <AppShell
        title="Crear lead"
        description="Carga una nueva oportunidad con copy bilingue, zona, precio y validaciones de estado."
      >
        <AdminLeadForm />
      </AppShell>
    </ProtectedRoute>
  );
}
