import { AppShell } from "@/components/layout/app-shell";
import { PurchaseDetailClient } from "@/components/dashboard/purchase-detail-client";
import { ProtectedRoute } from "@/modules/auth/components/protected-route";

export default async function PurchaseDetailPage({
  params,
}: {
  params: Promise<{ purchaseId: string }>;
}) {
  const { purchaseId } = await params;

  return (
    <ProtectedRoute roles={["professional", "admin"]}>
      <AppShell
        title="Seguimiento de compra"
        description="Accede al contacto desbloqueado y reporta si hubo contacto y cierre."
      >
        <PurchaseDetailClient purchaseId={purchaseId} />
      </AppShell>
    </ProtectedRoute>
  );
}
