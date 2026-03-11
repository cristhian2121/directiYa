import { AppShell } from "@/components/layout/app-shell";
import { LeadCatalogClient } from "@/components/leads/lead-catalog-client";
import { ProtectedRoute } from "@/modules/auth/components/protected-route";

export default function LeadsPage() {
  return (
    <ProtectedRoute roles={["professional", "admin"]}>
      <AppShell
        title="Catalogo de leads"
        description="Filtra oportunidades por oficio y ciudad, valida escasez y desbloquea el contacto cuando tenga sentido comercial."
      >
        <LeadCatalogClient />
      </AppShell>
    </ProtectedRoute>
  );
}
