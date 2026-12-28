import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { DashboardNavbar } from "@/components/navbar/dashboard-navbar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <AppSidebar />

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
            group-has-data-[collapsible=icon]/sidebar-wrapper:h-12
          "
        >
          <div className="flex w-full min-w-0 flex-1 items-center gap-2 px-4">
            <SidebarTrigger className="ml-1 shrink-0 lg:hidden" />

            <DashboardNavbar className="min-w-0 flex-1" />
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex flex-1 flex-col gap-4 p-4 pt-4">
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
          </div>

          <div className="min-h-screen flex-1 rounded-xl bg-muted/50 md:min-h-min" />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
