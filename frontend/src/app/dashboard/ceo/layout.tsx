import { ReactNode } from "react";
import RoleGuard from "@/components/auth/role-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";

export default function CeoLayout({ children }: { children: ReactNode }) {
  return (
    <RoleGuard roles={["CEO", "ADMIN"]}>
      <DashboardShell Role="CEO">{children}</DashboardShell>
    </RoleGuard>
  );
}
