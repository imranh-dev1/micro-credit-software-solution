import { ReactNode } from "react";
import RoleGuard from "@/components/auth/role-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";

export default function BranchManagerLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RoleGuard roles={["BRANCH_MANAGER", "CEO", "ADMIN"]}>
      <DashboardShell Role="BRANCH_MANAGER">{children}</DashboardShell>
    </RoleGuard>
  );
}
