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
  ADMIN_ROUTES,
  BRANCH_MANAGER_ROUTES,
  CEO_ROUTES,
  LOAN_OFFICER_ROUTES,
} from "@/routes";

const sidebarRoutes: Partial<Record<UserRole, SidebarItems>> = {
  ADMIN: ADMIN_ROUTES,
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
                      className="w-full text-muted-foreground transition-[color,background-color,width,height,padding] duration-300 ease-in-out hover:bg-primary hover:text-foreground focus:bg-primary focus:text-foreground active:bg-primary active:text-foreground data-open:bg-primary data-open:text-foreground data-open:hover:bg-primary data-open:hover:text-foreground data-active:bg-primary data-active:text-foreground"
                    >
                      {item.icon && (
                        <item.icon className="transition-colors group-hover/menu-button:text-foreground" />
                      )}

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
                          className="text-muted-foreground transition-colors duration-300 ease-in-out hover:bg-primary hover:text-foreground focus-visible:bg-primary focus-visible:text-foreground active:bg-primary active:text-foreground data-active:bg-primary data-active:text-foreground"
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
