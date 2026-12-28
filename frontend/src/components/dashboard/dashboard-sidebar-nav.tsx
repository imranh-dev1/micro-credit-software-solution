"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

import { SidebarItems, UserRole } from "@/types";
import {
  BRANCH_MANAGER_ROUTES,
  CEO_ROUTES,
  LOAN_OFFICER_ROUTES,
} from "@/routes";

const sidebarRoutes: Partial<Record<UserRole, SidebarItems>> = {
  CEO: CEO_ROUTES,
  BRANCH_MANAGER: BRANCH_MANAGER_ROUTES,
  LOAN_OFFICER: LOAN_OFFICER_ROUTES,
};

export function DashboardSidebarNav({ Role }: { Role: UserRole }) {
  const routes = sidebarRoutes[Role];

  const [openReport, setOpenReport] = useState<string | null>(null);

  return (
    <SidebarGroup>
      <SidebarGroupLabel>All Reports</SidebarGroupLabel>

      <SidebarMenu>
        {routes?.map((item) => {
          const isOpen = openReport === item.title;

          return (
            <Collapsible
              key={item.title}
              open={isOpen}
              onOpenChange={(open) => {
                setOpenReport(open ? item.title : null);
              }}
              className="group/collapsible"
            >
              <SidebarMenuItem>
                <CollapsibleTrigger
                  render={
                    <SidebarMenuButton
                      tooltip={item.title}
                      className="w-full"
                    >
                      {item.icon && <item.icon />}

                      <span>{item.title}</span>

                      <ChevronRight
                        className={`ml-auto transition-transform duration-200 ${
                          isOpen ? "rotate-90" : ""
                        }`}
                      />
                    </SidebarMenuButton>
                  }
                />

                <CollapsibleContent>
                  <SidebarMenuSub>
                    {item.items?.map((subItem) => (
                      <SidebarMenuSubItem key={subItem.title}>
                        <SidebarMenuSubButton
                          render={<Link href={subItem.url} />}
                        >
                          <span>{subItem.title}</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}