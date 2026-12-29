import type { LucideIcon } from "lucide-react";

export interface NavMenuItem {
  title: string;
  url?: string;
  icon?: LucideIcon;
  items?: NavMenuItem[];
}

export type DashboardNavMenuItems = NavMenuItem[];
