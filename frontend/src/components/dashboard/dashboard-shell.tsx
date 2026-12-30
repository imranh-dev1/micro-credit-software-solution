import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { DashboardNavbar } from "@/components/navbar/dashboard-navbar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { UserRole } from "@/types";
import { ReactNode } from "react";

export default function DashboardShell({
  children,
  Role,
}: {
  children: ReactNode;
  Role: UserRole;
}) {
  return (
    <SidebarProvider>
      <DashboardSidebar Role={Role} />

      <SidebarInset>
        <header
          className="
            sticky top-0 z-50
            flex h-16 w-full shrink-0 items-center
            border-b border-border/60
            bg-background/80
            backdrop-blur-xl
            supports-backdrop-filter:bg-background/70
            transition-all duration-300 ease-in-out
            group-has-data-[collapsible=icon]/sidebar-wrapper:h-12"
        >
          <div className="flex w-full min-w-0 flex-1 items-center gap-2 px-4">
            <SidebarTrigger className="ml-1 shrink-0 lg:hidden" />
            <DashboardNavbar Role={Role} className="min-w-0 flex-1" />
          </div>
        </header>
        {/* Dashboard Content */}
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
