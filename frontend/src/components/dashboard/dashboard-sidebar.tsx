"use client";

import * as React from "react";
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map as MapIcon,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { BrandLogo } from "../landing/BrandLogo";
import { UserRole } from "@/types";
import { DashboardSidebarNav } from "./dashboard-sidebar-nav";

export function DashboardSidebar({ Role }: { Role: UserRole }) {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="flex flex-row items-center gap-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <Link href="/">
                <BrandLogo />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarTrigger size={"lg"} className="bg-primary" />
      </SidebarHeader>
      <SidebarContent>
        <DashboardSidebarNav Role={Role} />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
