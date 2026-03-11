import { AppShell } from "@/components/layout/app-shell";
import { ProfileClient } from "@/components/dashboard/profile-client";
import { ProtectedRoute } from "@/modules/auth/components/protected-route";

export default function ProfilePage() {
  return (
    <ProtectedRoute roles={["professional", "admin"]}>
      <AppShell
        title="Perfil"
        description="Consulta tu perfil profesional, ciudad, oficios y estado de verificacion."
      >
        <ProfileClient />
      </AppShell>
    </ProtectedRoute>
  );
}
