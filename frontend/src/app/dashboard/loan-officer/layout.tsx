import { ReactNode } from "react";
import RoleGuard from "@/components/auth/role-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";

export default function BranchManagerLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RoleGuard roles={["ADMIN", "LOAN_OFFICER", "CEO", "BRANCH_MANAGER"]}>
      <DashboardShell Role="LOAN_OFFICER">{children}</DashboardShell>
    </RoleGuard>
  );
}
