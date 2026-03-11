import { AppShell } from "@/components/layout/app-shell";
import { LeadDetailClient } from "@/components/leads/lead-detail-client";
import { ProtectedRoute } from "@/modules/auth/components/protected-route";

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ leadId: string }>;
}) {
  const { leadId } = await params;

  return (
    <ProtectedRoute roles={["professional", "admin"]}>
      <AppShell
        title="Detalle del lead"
        description="Vista resumida o desbloqueada segun tus compras, con control de maximo tres ventas por oportunidad."
      >
        <LeadDetailClient leadId={leadId} />
      </AppShell>
    </ProtectedRoute>
  );
}
