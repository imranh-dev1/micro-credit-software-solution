"use client";

import Link from "next/link";
import { Sidebar as SidebarIcon } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

import { BrandLogo } from "../landing/BrandLogo";
import { UserRole } from "@/types";
import { DashboardSidebarNav } from "./dashboard-sidebar-nav";

export function DashboardSidebar({ Role }: { Role: UserRole }) {
  const { state } = useSidebar();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="flex flex-row items-center gap-2">
        {state === "expanded" && (
          <SidebarMenu className="min-w-0 flex-1">
            <SidebarMenuItem>
              <SidebarMenuButton size="lg">
                <Link href="/">
                  <BrandLogo />
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        )}

        <SidebarTrigger size="icon-lg" className="bg-primary" />
      </SidebarHeader>

      <SidebarContent>
        <DashboardSidebarNav Role={Role} />
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}
